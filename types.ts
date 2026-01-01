
export enum UserRole {
  OWNER = 'OWNER',         
  SINDICO = 'SINDICO',     
  SUBSINDICO = 'SUBSINDICO', 
  ZELADOR = 'ZELADOR',     
  MORADOR = 'MORADOR',     
  PRESTADOR = 'PRESTADOR'  
}

export enum ModuleType {
  DASHBOARD = 'Dashboard',
  ACCESS_MANAGEMENT = 'Acessos e Usuários',
  ACCESS_HISTORY = 'Histórico de Acessos',
  REMINDERS = 'Lembretes e Avisos',
  RESIDENTS = 'Moradores',
  RESERVATIONS = 'Agendamentos',
  CLEANING = 'Limpeza',
  SAUNA = 'Sauna',
  FINANCIAL = 'Contas',
  SERVICES = 'Relatório de Serviços',
  OCCURRENCES = 'Ocorrências',
  TASKS = 'Tarefas',
  MAINTENANCE = 'Manutenção',
  REPORTS = 'Relatórios de Uso'
}

export interface Reminder {
  id: string;
  condominioId: string;
  criadoPor: string;
  criadoPorNome: string;
  data: string;
  dataInicio: string;
  dataFim: string;
  descricao: string;
  prioridade: 'baixa' | 'media' | 'alta';
  titulo: string;
}

export type ActionType = 'view' | 'create' | 'edit' | 'delete';

export interface ModulePermission {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

export type RolePermissions = {
  [key in ModuleType]?: ModulePermission;
};

export interface Resident {
  id: string; 
  condominioId: string;
  condominioNome: string;
  nome: string;
  apto: string;
  telefone: string;
  garagem?: 'G1' | 'G2' | '';
  vaga?: string;
  placa?: string;
  foto?: string; 
  observacoes?: string;
  criadoEm: string;
  criadoPor: string;
  ativo?: boolean;
}

export type SpaceType = 'churrasqueira' | 'social' | 'quiosque' | 'sauna_seca' | 'sauna_umida' | 'salao-social' | 'festas' | 'salao' | 'social';

export interface Reservation {
  id: string;
  condominioId: string;
  criadoEm: string;
  criadoPor: string;
  data: string; 
  espaco: SpaceType;
  horaInicio: string;
  horaFim: string;
  observacoes: string;
  responsavel: string;
  status: 'liberado' | 'concluido' | 'cancelado' | 'excluido';
  unidade: string;
  residentId?: string;
}

export interface FinancialTransaction {
  id: string;
  condominioId: string;
  condominioNome: string;
  tipo: 'pagar' | 'receber';
  descricao: string;
  fornecedor: string;
  valor: number;
  vencimento: string; 
  status: 'pendente' | 'pago';
  categoria: string;
  observacoes: string;
  criadoEm: string;
  criadoPor: string;
  pagoEm?: string;
}

export interface PerformedService {
  id: string;
  condominioId: string;
  descricao: string;
  dataRealizacao: string;
  valor: number;
  categoria: 'Preventiva' | 'Corretiva' | 'Melhoria' | 'Emergencial';
  status: 'Pendente' | 'Em Andamento' | 'Concluído';
  prestador: string;
  observacoes: string;
  fotoAntes?: string;
  fotoDepois?: string;
  criadoEm: string;
  criadoPor: string;
}

export interface CleaningTask {
  id: string;
  condominioId: string;
  espaco: SpaceType;
  dataOriginalReserva: string;
  dataLimpeza: string;
  status: 'pendente' | 'realizada';
  responsavelReserva: string;
  unidadeReserva: string;
  responsavelLimpeza: string;
  horaInicio: string;
  horaFim: string;
  observacoes: string;
  finalizadoEm?: string;
  finalizadoPor?: string;
}

export type SaunaType = 'Seca' | 'Úmida';

export interface SaunaSession {
  id: string;
  condominioId: string;
  saunaType: SaunaType;
  residentName: string;
  unit: string;
  startTime: string;
  status: 'Ativa' | 'Concluída';
  endTime?: string;
  criadoEm?: any;
}

export interface TaskHistory {
  concluidoPor: string;
  concluidoPorNome: string;
  dataConclusao: string;
  dataBase: string; 
  tempoExecucao?: string;
}

export interface Task {
  id: string;
  condominioId: string;
  titulo: string;
  descricao: string;
  tipo: 'recorrente' | 'unica';
  turno: 'diurno' | 'noturno';
  diasSemana?: number[]; 
  dataUnica?: string;
  ativo: boolean;
  historicoConclusao: TaskHistory[];
  criadoEm: string;
}

export type OccurrenceStatus = 'aberto' | 'em_andamento' | 'resolvido' | 'cancelado';
export type OccurrencePriority = 'baixa' | 'media' | 'alta';
export type OccurrenceCategory = 'barulho' | 'manutencao' | 'limpeza' | 'seguranca' | 'outros';

export interface OccurrenceUpdate {
  usuarioId: string;
  usuarioNome: string;
  texto: string;
  data: string;
  statusAnterior?: OccurrenceStatus;
  statusNovo?: OccurrenceStatus;
  fotos?: string[]; 
}

export interface Occurrence {
  id: string;
  condominioId: string;
  titulo: string;
  descricao: string;
  moradorId: string;
  moradorNome: string;
  unidade: string;
  status: OccurrenceStatus;
  prioridade: OccurrencePriority;
  categoria: OccurrenceCategory;
  fotos: string[]; 
  interacoes: OccurrenceUpdate[];
  criadoEm: string;
  finalizadoEm?: string;
  finalizadoPor?: string;
  local?: string;
  previsao?: string;
}
