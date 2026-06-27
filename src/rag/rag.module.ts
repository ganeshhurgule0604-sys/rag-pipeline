import { Module } from '@nestjs/common';
import { RagService } from './rag.service';
import { RagController } from './rag.controller';
import { PineconeModule } from 'src/pinecone/pinecone.module';
import { OpenaiModule } from 'src/openai/openai.module';

@Module({
  imports:[PineconeModule,OpenaiModule],
  providers: [RagService],
  controllers: [RagController]
})
export class RagModule {}
