import type { RestFetchReaderOnmessage } from '@vunk/shared/fetch'
import { restFetch } from '@vunk/shared/fetch'

/**
 * @description Agent request to the SSTIDP service.
 */
export async function agentRequest (
  onmessage: RestFetchReaderOnmessage,
  data: {
    message: string
    chatId: string
  },
) {
  return restFetch.reader({
    url: `/application/chat_message/${data.chatId}`,
    onmessage,
  }, {
    // headers: {
    //   authorization: import.meta.env.VITE_SSTIDP_KEY,
    // },
    data: {
      message: data.message,
    },
  })
}

/**
 * @description Create a new chat session with the SSTIDP service.
 */
export async function cChatId (): Promise<string> {
  return restFetch.request({
    url: `/application/${import.meta.env.VITE_SSTIDP_APPID}/chat/open`,
    method: 'GET',
  }).then((res) => {
    return res.data
  })
}
