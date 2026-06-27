import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PineconeModule } from './pinecone/pinecone.module';
import { OpenaiModule } from './openai/openai.module';
import { DocumentModule } from './document/document.module';
import { RagModule } from './rag/rag.module';
import { ConfigModule } from '@nestjs/config';
import { AgentModule } from './agent/agent.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal:true
  }),PineconeModule, OpenaiModule, DocumentModule, RagModule, AgentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
