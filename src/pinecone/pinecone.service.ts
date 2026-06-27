import { Injectable } from '@nestjs/common';
import { Pinecone } from '@pinecone-database/pinecone';

@Injectable()
export class PineconeService {
    private readonly clients:Pinecone;
    constructor(){
        this.clients =new Pinecone({
            apiKey: process.env.PINECONE_API_KEY!,
        })
    }
    getIndex(){
        return this.clients.index(
            process.env.PINECONE_INDEX_NAME!,
        )

    }
}
