import { PineconeStore } from '@langchain/pinecone';
import { Injectable } from '@nestjs/common';
import { OpenaiService } from 'src/openai/openai.service';
import { PineconeService } from 'src/pinecone/pinecone.service';

@Injectable()
export class RagService {
    constructor(
        private readonly openService:OpenaiService,
        private readonly pineconeService:PineconeService
    ){}

    async askQuestion(question:string){
        console.log(question)
        const embedding = this.openService.getEmbedding();

        const vectoreStore =
        await PineconeStore.fromExistingIndex(
            embedding,{
                pineconeIndex:this.pineconeService.getIndex()
            }
        )
        const docs = await vectoreStore.similaritySearch(
            question,
            5
        )

        const context =docs.map((doc)=>doc.pageContent).join('\n');

        const llm =this.openService.getLLM();

        const response = await llm.invoke(`
            Context:
            ${context}
            
            Question:
            ${question}
            Answer from the context only`);

            return response.content
    }
}
