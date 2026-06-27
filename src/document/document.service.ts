import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { PineconeStore } from '@langchain/pinecone';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { Injectable } from '@nestjs/common';
import { OpenaiService } from 'src/openai/openai.service';
import { PineconeService } from 'src/pinecone/pinecone.service';

@Injectable()
export class DocumentService {
    constructor(
            private readonly openaiService: OpenaiService,
    private readonly pineconeService: PineconeService,

    ){}

    async uploadFile(filePath:string){
        const loader = new PDFLoader(filePath);

        const docs =await loader.load();

        const splitter = new RecursiveCharacterTextSplitter({
            chunkOverlap:100,
            chunkSize:1000,
        })

        const splitDocs =await splitter.splitDocuments(docs);


        const embedding = this.openaiService.getEmbedding();

        await PineconeStore.fromDocuments(
            splitDocs,
            embedding,
            {
                pineconeIndex:
                this.pineconeService.getIndex()
            }
        )

        return {
              message: 'PDF uploaded successfully',
              chunks: splitDocs.length,
        }
    }
}
