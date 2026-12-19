'use client';

import Image from 'next/image';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  Github,
  Headset,
  Instagram,
  Linkedin,
  LockKeyhole,
  Network,
  ServerCog,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const whatsappUrl =
  'https://wa.me/5569993319084?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20as%20solu%C3%A7%C3%B5es%20da%20EB.';
const logoSrc = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/LogoEB.png`;

const services = [
  {
    icon: ShieldCheck,
    title: 'Segurança da informação',
    description:
      'Mais proteção para seus dados, sistemas e operação, com soluções pensadas para a realidade do seu negócio.',
    image: '/services/security.jpg',
    imageAlt: 'Detalhe de circuitos eletrônicos em uma placa de computador',
    number: '01',
  },
  {
    icon: Cloud,
    title: 'Soluções em nuvem',
    description:
      'Ambientes conectados, acessíveis e preparados para acompanhar o crescimento da sua empresa.',
    image: '/services/cloud.jpg',
    imageAlt: 'Vista da Terra à noite, representando conectividade global',
    number: '02',
  },
  {
    icon: ServerCog,
    title: 'Suporte especializado',
    description:
      'Apoio técnico para resolver desafios do dia a dia e manter tudo funcionando.',
    image: '/services/support.jpg',
    imageAlt: 'Técnico realizando manutenção em uma placa de computador',
    number: '03',
  },
  {
    icon: Network,
    title: 'Redes e infraestrutura',
    description:
      'Infraestrutura confiável para conectar pessoas, ferramentas e processos com mais eficiência.',
    image: '/services/network.jpg',
    imageAlt: 'Equipamentos e servidores em um data center',
    number: '04',
  },
  {
    icon: Headset,
    title: 'Consultoria em T.I.',
    description:
      'Orientação próxima para escolher tecnologias e transformar necessidades em soluções práticas.',
    image: '/services/consulting.jpg',
    imageAlt: 'Equipe reunida em uma conversa de planejamento',
    number: '05',
  },
];

const projects = [
  {
    title: 'Modernização da infraestrutura',
    description:
      'Estruturação de redes, equipamentos e ambientes de trabalho para aumentar estabilidade e facilitar a expansão da empresa.',
    tech: ['Redes', 'Servidores', 'Monitoramento'],
    category: 'Infraestrutura',
    number: '01',
  },
  {
    title: 'Proteção e continuidade',
    description:
      'Adoção de práticas de segurança, backups e controles para reduzir riscos e manter os dados da operação acessíveis.',
    tech: ['Backup', 'Segurança', 'Recuperação'],
    category: 'Segurança da informação',
    number: '02',
  },
  {
    title: 'Suporte técnico contínuo',
    description:
      'Atendimento técnico próximo para identificar problemas, manter equipamentos em funcionamento e orientar a equipe.',
    tech: ['Help desk', 'Diagnóstico', 'Manutenção'],
    category: 'Suporte especializado',
    number: '03',
  },
];

const skills = [
  { title: 'Infraestrutura', items: ['Redes', 'Servidores', 'Nuvem', 'Backup'] },
  { title: 'Segurança', items: ['Antivírus', 'Firewall', 'LGPD', 'Controles'] },
  { title: 'Atendimento', items: ['Suporte', 'Diagnóstico', 'Consultoria', 'Monitoramento'] },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050b16] text-slate-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#050b16]/85 backdrop-blur-xl">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8"
        >
          <a href="#inicio" className="flex items-center gap-3" aria-label="EB, início">
            <Image
              src={logoSrc}
              alt=""
              width={44}
              height={44}
              className="rounded-full"
              priority
            />
            <span className="leading-tight">
              <span className="block text-base font-bold tracking-wide text-white">
                EB <span className="text-sky-400">Tecnologia</span>
              </span>
              <span className="text-[11px] tracking-[0.18em] text-slate-400">
                &amp; SOLUÇÕES
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a className="nav-link" href="#servicos">Serviços</a>
            <a className="nav-link" href="#sobre">Sobre</a>
            <a className="nav-link" href="#projetos">Projetos</a>
            <a className="nav-link" href="#contato">Contato</a>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 px-4 py-2 text-sm font-semibold text-amber-200 transition hover:border-amber-300 hover:bg-amber-300/10"
          >
            Fale com a EB <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section id="inicio" className="hero-grid relative px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
        <div className="pointer-events-none absolute -left-40 top-28 h-96 w-96 rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-36 top-36 h-96 w-96 rounded-full bg-amber-500/[0.08] blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-4 py-2 text-xs font-medium uppercase tracking-[0.17em] text-sky-200">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              Inovação · Suporte · Resultados
            </div>
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[4.35rem]">
              Sua empresa sempre conectada,
              <span className="mt-2 block bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                mais produtiva.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Tecnologia e soluções completas de T.I. para pequenas e grandes empresas.
              Você foca no seu negócio — nós cuidamos da sua tecnologia.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <Button className="h-12 w-full rounded-full bg-gradient-to-r from-amber-300 to-amber-500 px-7 font-bold text-slate-950 shadow-lg shadow-amber-500/10 hover:from-amber-200 hover:to-amber-400 sm:w-auto">
                  Vamos conversar <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <a href="#servicos">
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-full border-slate-700 bg-white/[0.03] px-7 text-slate-100 hover:border-sky-400/60 hover:bg-sky-400/10 hover:text-white sm:w-auto"
                >
                  Conheça nossas soluções <ArrowDown className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-slate-400">
              <span><strong className="text-white">7+ anos</strong> em tecnologia</span>
              <span><strong className="text-white">Soluções completas</strong> para empresas</span>
              <span><strong className="text-white">Atendimento próximo</strong> e especializado</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-transparent to-amber-400/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#091525]/95 p-6 shadow-2xl shadow-black/40 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div className="flex items-center gap-3">
                  <Image src={logoSrc} alt="Símbolo EB" width={48} height={48} className="rounded-full" />
                  <div>
                    <p className="font-semibold text-white">EB Tecnologia &amp; Soluções</p>
                    <p className="mt-1 text-xs text-slate-400">Tecnologia a serviço do seu negócio</p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  Sempre conectado
                </span>
              </div>
              <div className="py-8">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-300">
                  Seu parceiro em T.I.
                </p>
                <p className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Mais tempo para o que faz seu negócio crescer.
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Da infraestrutura ao suporte, conte com um parceiro próximo em cada etapa.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {services.slice(0, 4).map(({ icon: Icon, title }) => (
                  <div key={title} className="flex min-h-[76px] items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                      <Icon size={18} />
                    </span>
                    <span className="text-xs font-medium leading-5 text-slate-200">{title}</span>
                  </div>
                ))}
              </div>
              <a href="#contato" className="mt-5 flex items-center justify-between rounded-xl bg-gradient-to-r from-amber-300 to-amber-500 px-5 py-4 font-bold text-slate-950 transition hover:brightness-110">
                Vamos cuidar da sua tecnologia <ArrowRight size={18} />
              </a>
            </div>
            <div className="absolute -bottom-14 -left-5 z-10 hidden rounded-2xl border border-sky-300/20 bg-[#0b1c2f] px-5 py-4 shadow-xl sm:block">
              <p className="text-xs uppercase tracking-wider text-slate-400">Foco no seu negócio</p>
              <p className="mt-1 font-semibold text-white">A tecnologia é com a EB<span className="text-amber-300">.</span></p>
            </div>
          </div>
        </div>
        <a href="#servicos" className="mx-auto mt-16 flex w-fit items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 transition hover:text-sky-300">
          Explore <ArrowDown size={14} />
        </a>
      </section>

      <section id="servicos" className="border-y border-white/[0.06] bg-[#08111f] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="section-eyebrow">O que fazemos</p>
              <h2 className="section-title mt-3">Tecnologia que trabalha <span className="text-sky-300">por você.</span></h2>
            </div>
            <p className="max-w-lg leading-7 text-slate-400">
              Soluções de T.I. integradas para simplificar sua operação, proteger seus dados
              e abrir espaço para novas possibilidades.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {services.map(({ icon: Icon, title, description, image, imageAlt, number }) => (
              <article key={title} className="service-card group rounded-2xl border border-white/[0.08] bg-[#0b1727] p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/35 hover:bg-[#0d1d30]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-300/15 bg-sky-400/[0.08] text-sky-300 transition group-hover:border-sky-300/30 group-hover:bg-sky-400/15">
                    <Icon size={21} />
                  </span>
                  <span className="text-xs tracking-widest text-slate-600">{number}</span>
                </div>
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${image}`}
                  alt={imageAlt}
                  width={960}
                  height={600}
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  className="mt-5 h-32 w-full rounded-xl object-cover"
                />
                <h3 className="mt-6 text-lg font-semibold leading-6 text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="section-eyebrow">Quem está por trás</p>
            <h2 className="section-title mt-3">Experiência técnica. <span className="text-amber-300">Visão de negócio.</span></h2>
            <p className="mt-6 leading-7 text-slate-400">
              Sou Evandro da Silva Batista, profissional de tecnologia com mais de 7 anos de
              experiência e Bacharel em Engenharia de Computação, com atuação voltada a soluções
              práticas de infraestrutura e T.I. para empresas.
            </p>
            <p className="mt-4 leading-7 text-slate-400">
              Na EB, conecto suporte técnico, segurança, redes e consultoria para resolver
              desafios reais, manter a operação funcionando e ajudar o negócio a crescer
              com mais confiança.
            </p>
            <a href="#contato" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200">
              Vamos conversar sobre sua empresa <ArrowDownRight size={17} />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {skills.map((skill) => (
              <Card key={skill.title} className="border-white/[0.08] bg-[#091321]">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-white">{skill.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300">
                      {item}
                    </span>
                  ))}
                </CardContent>
              </Card>
            ))}
            <div className="sm:col-span-3 flex items-center gap-4 rounded-2xl border border-amber-300/15 bg-amber-300/[0.04] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-300/10 text-amber-300">
                <LockKeyhole size={21} />
              </span>
              <p className="text-sm leading-6 text-slate-300">
                <strong className="text-white">Tecnologia com propósito:</strong> segurança,
                desempenho e uma experiência que respeita as necessidades de quem usa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="border-y border-white/[0.06] bg-[#08111f] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Trabalho em destaque</p>
              <h2 className="section-title mt-3">Tecnologia que vira <span className="text-sky-300">solução.</span></h2>
            </div>
            <p className="max-w-md leading-7 text-slate-400">
              Exemplos de soluções em T.I. voltadas à segurança, estabilidade e produtividade da sua empresa.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0b1727] p-6 transition hover:border-amber-300/30">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300">
                    <Code2 size={19} />
                  </span>
                  <span className="text-xs uppercase tracking-[0.15em] text-slate-500">{project.category}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-sky-300/10 bg-sky-300/[0.05] px-3 py-1 text-xs text-sky-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex items-center border-t border-white/[0.08] pt-4 text-sm font-semibold text-slate-200">
                  Solução sob medida
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="relative px-5 py-20 sm:px-8 sm:py-24">
        <div className="absolute left-1/2 top-1/2 h-72 w-[min(90%,800px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.08] blur-[100px]" />
        <div className="relative mx-auto max-w-4xl rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#0d1d30] to-[#091321] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/10 text-amber-300">
            <Headset size={23} />
          </div>
          <p className="section-eyebrow mt-6">Vamos conversar</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Foque no seu negócio. <span className="text-amber-300">A T.I. é com a EB.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Conte o que sua empresa precisa. Vamos encontrar juntos a solução certa para você.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <Button className="h-12 w-full rounded-full bg-gradient-to-r from-amber-300 to-amber-500 px-7 font-bold text-slate-950 hover:brightness-110 sm:w-auto">
                Chame no WhatsApp <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a
              href="https://www.instagram.com/eb.evandrobatista/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/10 px-6 text-sm font-medium text-slate-200 transition hover:border-sky-300/40 hover:bg-sky-300/[0.06]"
            >
              <Instagram size={17} /> @eb.evandrobatista
            </a>
          </div>
          <p className="mt-5 text-sm text-slate-500">WhatsApp: (69) 98331-9084</p>
        </div>
      </section>

      <footer className="border-t border-white/[0.07] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <a href="#inicio" className="flex items-center gap-2.5">
            <Image src={logoSrc} alt="" width={32} height={32} className="rounded-full" />
            <span className="text-sm font-semibold text-slate-300">EB Tecnologia &amp; Soluções</span>
          </a>
          <p className="text-center text-xs text-slate-500">© 2026 EB Tecnologia &amp; Soluções. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a aria-label="GitHub" href="https://github.com/EVANDRO-BATISTA" target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-white">
              <Github size={17} />
            </a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/evandro-batista-web-development-263594187/" target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-white">
              <Linkedin size={17} />
            </a>
            <a aria-label="Instagram" href="https://www.instagram.com/eb.evandrobatista/" target="_blank" rel="noreferrer" className="text-slate-500 transition hover:text-white">
              <Instagram size={17} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
