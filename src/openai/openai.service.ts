import { Injectable } from '@nestjs/common';
import {ChatOpenAI, OpenAIEmbeddings} from '@langchain/openai';
import { calculatorTool } from 'src/tools/calculator';
import { createAgent } from 'langchain';

@Injectable()
export class OpenaiService {
    getEmbedding(){
        return new OpenAIEmbeddings({

            model:'text-embedding-3-small',
            apiKey:process.env.OPENAI_API_KEY
        })
    }
    getLLM(){
        return new ChatOpenAI({
            model: 'gpt-4o-mini',
            apiKey: process.env.OPENAI_API_KEY,
            temperature: 0,
        })
    }

    getAgent(){
    const llm = this.getLLM();

    return createAgent({
      model: llm,
      tools: [calculatorTool],
    });
    }
}
