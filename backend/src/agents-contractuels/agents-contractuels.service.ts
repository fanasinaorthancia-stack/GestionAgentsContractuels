
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AgentContractuel } from './agent-contractuel.entity';

@Injectable()
export class AgentsContractuelsService {
  constructor(
    @InjectRepository(AgentContractuel)
    private readonly agentRepository: Repository<AgentContractuel>,
  ) {}

  async create(data: Partial<AgentContractuel>) {
    const agent = this.agentRepository.create(data);
    return this.agentRepository.save(agent);
  }

  async findAll() {
    return this.agentRepository.find({
      where: { actif: 1 },
      order: { id_agent: 'DESC' },
    });
  }

  async search(mot: string) {
    if (!mot?.trim()) {
      return this.findAll();
    }

    return this.agentRepository
      .createQueryBuilder('agent')
      .where('agent.actif = :actif', { actif: 1 })
      .andWhere(
        '(agent.matricule LIKE :mot OR agent.nom LIKE :mot OR agent.prenom LIKE :mot)',
        { mot: `%${mot.trim()}%` },
      )
      .orderBy('agent.id_agent', 'DESC')
      .getMany();
  }

  async findOne(id: number) {
    const agent = await this.agentRepository.findOneBy({ id_agent: id });

    if (!agent) {
      throw new NotFoundException('Agent contractuel introuvable');
    }

    return agent;
  }

  async update(id: number, data: Partial<AgentContractuel>) {
    const agent = await this.findOne(id);
    Object.assign(agent, data);
    return this.agentRepository.save(agent);
  }

  async archive(id: number) {
    const agent = await this.findOne(id);
    agent.actif = 0;
    await this.agentRepository.save(agent);

    return { message: 'Agent archivé avec succès' };
  }
    async remove(id: number) {
    const agent = await this.findOne(id);

    await this.agentRepository.remove(agent);

    return { message: 'Agent supprimé avec succès' };
  }
}
