import { Injectable } from '@nestjs/common';
import { OpenaiService } from 'src/openai/openai.service';

@Injectable()
export class AgentService {
  constructor(private readonly openaiService: OpenaiService) {}

  async chat(message: string) {
    const agent = this.openaiService.getAgent();

    const result = await agent.invoke({
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
    });

    console.log(result);

    return result.messages[result.messages.length - 1].content;
  }
}