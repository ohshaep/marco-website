import protobuf from 'protobufjs';

interface WebSocketOptions {
  url: string;
  protoUrl?: string;
  messageType?: string;
  reconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  onOpen?: () => void;
  onMessage?: (data: Record<string, unknown>) => void;
  onClose?: () => void;
  onError?: (error: Event | Error) => void;
}

export function useWebSocket(options: WebSocketOptions) {
  const {
    url = `${useRuntimeConfig().public.NUXT_PUBLIC_WWS}/ws/v1/market`,
    protoUrl = '/market.proto',
    messageType = 'market.v1.TickEvent',
    reconnect = true,
    reconnectInterval = 3000,
    maxReconnectAttempts = 5,
    onOpen,
    onMessage,
    onClose,
    onError
  } = options;

  const status = ref<'connecting' | 'open' | 'closed'>('closed');

  let ws: WebSocket | null = null;
  let MessageType: protobuf.Type | null = null;
  let reconnectCount = 0;
  let manualClose = false;

  // 初始化 Protobuf
  const initProtobuf = async () => {
    if (MessageType)
      return MessageType;

    const root = await protobuf.load(protoUrl);
    MessageType = root.lookupType(messageType);

    return MessageType;
  };

  // 解码收到的 Protobuf 数据
  const decodeMessage = async (data: ArrayBuffer | Blob) => {
    try {
      const type = await initProtobuf();

      const buffer = data instanceof Blob
        ? await data.arrayBuffer()
        : data;

      const message = type.decode(new Uint8Array(buffer));

      // 转换成普通 JS 对象
      return type.toObject(message, {
        longs: String,
        enums: String,
        bytes: Uint8Array,
        defaults: true,
        arrays: true,
        objects: true
      }) as Record<string, unknown>;
    }
    catch (error) {
      onError?.(error as Error);
      return null;
    }
  };

  // 连接 WebSocket
  const connect = async () => {
    if (!import.meta.client)
      return;

    if (ws && (
      ws.readyState === WebSocket.OPEN
      || ws.readyState === WebSocket.CONNECTING
    )) {
      return;
    }

    manualClose = false;
    status.value = 'connecting';

    try {
      await initProtobuf();

      ws = new WebSocket(url);

      // 接收二进制数据
      ws.binaryType = 'arraybuffer';

      ws.onopen = () => {
        status.value = 'open';
        reconnectCount = 0;
        onOpen?.();
      };

      ws.onmessage = async (event: MessageEvent<ArrayBuffer | Blob | string>) => {
        if (typeof event.data === 'string') {
          try {
            const data: unknown = JSON.parse(event.data);
            if (!data || typeof data !== 'object' || Array.isArray(data))
              throw new Error('WebSocket 文本消息不是 JSON 对象');
            onMessage?.(data as Record<string, unknown>);
          }
          catch (error) {
            onError?.(error as Error);
          }
          return;
        }

        const data = await decodeMessage(event.data);

        if (data) {
          onMessage?.(data);
        }
      };

      ws.onerror = (event) => {
        onError?.(event);
      };

      ws.onclose = () => {
        status.value = 'closed';
        onClose?.();

        // 自动重连
        if (
          reconnect
          && !manualClose
          && reconnectCount < maxReconnectAttempts
        ) {
          reconnectCount++;

          setTimeout(() => {
            connect();
          }, reconnectInterval);
        }
      };
    }
    catch (error) {
      status.value = 'closed';
      onError?.(error as Error);
    }
  };

  // 发送 JSON 控制消息
  const send = (data: Record<string, unknown>) => {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      console.warn('[WebSocket] 当前连接未建立');
      return false;
    }

    try {
      ws.send(JSON.stringify(data));
      return true;
    }
    catch (error) {
      onError?.(error as Error);
      return false;
    }
  };

  // 主动断开
  const close = () => {
    manualClose = true;
    reconnectCount = maxReconnectAttempts;

    if (ws) {
      ws.close();
      ws = null;
    }

    status.value = 'closed';
  };

  // 组件卸载自动断开
  if (import.meta.client) {
    onScopeDispose(close);
  }

  return {
    status: readonly(status),
    connect,
    send,
    close
  };
}
