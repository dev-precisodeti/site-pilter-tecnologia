/**
 * PILTER TECNOLOGIA — ANTIGRAVITY WHITE INTERACTIVE ENGINE & WHATSAPP INTEGRATION
 * Official WhatsApp Target: +55 21 98105-7448
 */

const WHATSAPP_NUMBER = '5521981057448';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Dynamic Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. LGPD Cookie Consent & Legal Modals
  initLgpdCompliance();

  // 4. Floating Pill Header & Mobile Menu
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 5. Scenarios Architecture Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(`tab-${targetTab}`);
      if (panel) {
        panel.classList.add('active');
      }
    });
  });

  // 6. Quick-Select Service Buttons -> Pre-fill contact form & scroll to #contato
  const serviceSelectEl = document.getElementById('servico');
  const contactSection = document.getElementById('contato');

  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedService = btn.getAttribute('data-select-service');

      if (serviceSelectEl && selectedService) {
        let matched = false;
        Array.from(serviceSelectEl.options).forEach((opt) => {
          if (opt.value === selectedService) {
            serviceSelectEl.value = selectedService;
            matched = true;
          }
        });
        if (!matched) {
          const customOpt = document.createElement('option');
          customOpt.value = selectedService;
          customOpt.textContent = selectedService;
          serviceSelectEl.appendChild(customOpt);
          serviceSelectEl.value = selectedService;
        }
      }

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const nomeInput = document.getElementById('nome');
          if (nomeInput) nomeInput.focus();
        }, 600);
      }
    });
  });

  // 7. Interactive Solution Simulator / Configurator
  const simProfile = document.getElementById('simProfile');
  const simServices = document.getElementById('simServices');
  const simScale = document.getElementById('simScale');
  const simRecTitle = document.getElementById('simRecTitle');
  const simRecDesc = document.getElementById('simRecDesc');
  const simSendWhatsapp = document.getElementById('simSendWhatsapp');

  function updateSimulatorRecommendation() {
    if (!simProfile || !simServices || !simScale) return;

    const profile = simProfile.querySelector('.sim-chip.active')?.getAttribute('data-val') || 'Empresa';
    const activeServices = Array.from(simServices.querySelectorAll('.sim-chip.active')).map((el) =>
      el.getAttribute('data-val')
    );
    const scale = simScale.querySelector('.sim-chip.active')?.getAttribute('data-val') || '';

    const servicesText = activeServices.length > 0 ? activeServices.join(' + ') : 'Consultoria Personalizada';

    if (simRecTitle) {
      simRecTitle.textContent = `${servicesText} para ${profile}`;
    }
    if (simRecDesc) {
      simRecDesc.textContent = `Arquitetura dimensionada para ${scale.toLowerCase()}, com atendimento direto pela engenharia Pilter.`;
    }
  }

  [simProfile, simScale].forEach((group) => {
    if (!group) return;
    group.querySelectorAll('.sim-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.sim-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        updateSimulatorRecommendation();
      });
    });
  });

  if (simServices) {
    simServices.querySelectorAll('.sim-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('active');
        if (simServices.querySelectorAll('.sim-chip.active').length === 0) {
          chip.classList.add('active');
        }
        updateSimulatorRecommendation();
      });
    });
  }

  if (simSendWhatsapp) {
    simSendWhatsapp.addEventListener('click', () => {
      const profile = simProfile?.querySelector('.sim-chip.active')?.getAttribute('data-val') || '';
      const activeServices = Array.from(simServices?.querySelectorAll('.sim-chip.active') || []).map((el) =>
        el.getAttribute('data-val')
      );
      const scale = simScale?.querySelector('.sim-chip.active')?.getAttribute('data-val') || '';

      const text = [
        'Olá, equipe *Pilter Tecnologia*! Configurei uma solução no site e gostaria de uma proposta:',
        '',
        `*Ambiente:* ${profile}`,
        `*Serviços:* ${activeServices.join(', ')}`,
        `*Porte Estimado:* ${scale}`,
        '',
        'Podem me enviar uma análise de viabilidade?'
      ].join('\n');

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  // 8. Brazilian Phone Input Mask
  const phoneInput = document.getElementById('telefone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (digits.length > 6) {
        if (digits.length === 11) {
          e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
        } else {
          e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
        }
      } else if (digits.length > 2) {
        e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      } else if (digits.length > 0) {
        e.target.value = `(${digits}`;
      }
    });
  }

  // 9. WhatsApp Contact Form Submission
  const whatsappForm = document.getElementById('whatsappForm');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome')?.value.trim() || '';
      const empresa = document.getElementById('empresa')?.value.trim() || '';
      const telefone = document.getElementById('telefone')?.value.trim() || '';
      const localidade = document.getElementById('localidade')?.value.trim() || '';
      const servico = document.getElementById('servico')?.value || '';
      const mensagem = document.getElementById('mensagem')?.value.trim() || '';

      const lines = [
        'Olá, *Pilter Tecnologia*! Solicito atendimento através do formulário do site:',
        '',
        `*Nome:* ${nome}`,
        `*Empresa/Shopping:* ${empresa}`,
        `*WhatsApp/Telefone:* ${telefone}`,
        `*Localidade:* ${localidade}`,
        `*Serviço Desejado:* ${servico}`
      ];

      if (mensagem) {
        lines.push(`*Detalhes:* ${mensagem}`);
      }

      const fullMessage = lines.join('\n');
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`;

      window.open(whatsappUrl, '_blank', 'noopener');
    });
  }

  // 10. Asaas 2ª Via de Fatura Portal Lookup
  initAsaasInvoicePortal();

  // 11. Creative IT Consulting Interactive Animations
  initTiConsultingAnimations();
});

function formatCurrencyBRL(value) {
  const num = Number(value || 0);
  return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatDateBR(isoDate) {
  if (!isoDate) return '-';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initAsaasInvoicePortal() {
  const form = document.getElementById('invoiceSearchForm');
  const input = document.getElementById('invoiceQuery');
  const clearBtn = document.getElementById('invoiceClearBtn');
  const submitBtn = document.getElementById('invoiceSubmitBtn');
  const resultsArea = document.getElementById('invoiceResultsArea');
  const questionEl = document.getElementById('antibotQuestion');
  const answerInput = document.getElementById('antibotAnswer');
  const refreshBtn = document.getElementById('antibotRefreshBtn');
  const trapInput = document.getElementById('invoiceWebsiteTrap');

  if (!form || !input || !resultsArea) return;

  let currentChallengeToken = '';

  async function loadAntibotChallenge() {
    if (questionEl) questionEl.textContent = 'Carregando...';
    if (answerInput) answerInput.value = '';
    try {
      const res = await fetch('/api/faturas?action=challenge');
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) throw new Error('offline');
      const data = await res.json();
      if (data.ok && data.question && data.token) {
        currentChallengeToken = data.token;
        if (questionEl) questionEl.textContent = data.question;
        return;
      }
      throw new Error('invalid');
    } catch {
      // Fallback local challenge when opened without server
      const a = Math.floor(Math.random() * 8) + 2;
      const b = Math.floor(Math.random() * 8) + 1;
      currentChallengeToken = `local:${a + b}`;
      if (questionEl) questionEl.textContent = `Quanto é ${a} + ${b}?`;
    }
  }

  loadAntibotChallenge();

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      loadAntibotChallenge();
    });
  }

  if (answerInput) {
    answerInput.addEventListener('input', () => {
      answerInput.value = answerInput.value.replace(/\D/g, '').slice(0, 3);
    });
  }

  input.addEventListener('input', () => {
    // Allow digits only and apply automatic CPF (11) or CNPJ (14) mask
    const digits = input.value.replace(/\D/g, '').slice(0, 14);
    let formatted = digits;
    if (digits.length <= 11) {
      if (digits.length > 9) {
        formatted = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
      } else if (digits.length > 6) {
        formatted = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
      } else if (digits.length > 3) {
        formatted = `${digits.slice(0, 3)}.${digits.slice(3)}`;
      }
    } else {
      formatted = `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`;
    }
    input.value = formatted;

    if (clearBtn) {
      clearBtn.hidden = digits.length === 0;
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      clearBtn.hidden = true;
      resultsArea.hidden = true;
      resultsArea.innerHTML = '';
      input.focus();
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const rawQuery = input.value.trim();
    const digits = rawQuery.replace(/\D/g, '');
    const answerVal = (answerInput?.value || '').trim();
    const hpVal = (trapInput?.value || '').trim();

    if (digits.length !== 11 && digits.length !== 14) {
      resultsArea.hidden = false;
      resultsArea.innerHTML = `
        <div class="invoice-error-box">
          <strong style="display: block; margin-bottom: 4px;">CPF ou CNPJ inválido</strong>
          <p style="font-size: 0.9rem;">Por segurança (LGPD), informe um <strong>CPF (11 dígitos)</strong> ou <strong>CNPJ (14 dígitos)</strong> completo para consultar suas faturas.</p>
        </div>
      `;
      return;
    }

    if (!answerVal) {
      resultsArea.hidden = false;
      resultsArea.innerHTML = `
        <div class="invoice-error-box">
          <strong style="display: block; margin-bottom: 4px;">Verificação anti-robô obrigatória</strong>
          <p style="font-size: 0.9rem;">Responda ao cálculo de segurança antes de buscar suas faturas.</p>
        </div>
      `;
      answerInput?.focus();
      return;
    }

    resultsArea.hidden = false;
    resultsArea.innerHTML = `
      <div class="invoice-loading">
        <p class="mono-text">VERIFICANDO SEGURANÇA E CONSULTANDO FATURAS...</p>
        <p style="color: var(--ink-secondary); font-size: 0.9rem; margin-top: 6px;">Aguarde um instante enquanto localizamos seu CPF/CNPJ.</p>
      </div>
    `;

    if (submitBtn) {
      submitBtn.disabled = true;
    }

    try {
      const qs = new URLSearchParams({
        q: digits,
        ca: answerVal,
        ct: currentChallengeToken,
        hp: hpVal
      }).toString();

      const response = await fetch(`/api/faturas?${qs}`);
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('STATIC_HOST_FALLBACK');
      }
      const data = await response.json();

      // Always rotate the anti-bot challenge after each attempt
      loadAntibotChallenge();

      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Não foi possível consultar as faturas no momento.');
      }

      if (!data.customers || data.customers.length === 0) {
        resultsArea.innerHTML = `
          <div class="invoice-empty">
            <h4 style="font-family: var(--font-display); font-size: 1.15rem; margin-bottom: 6px;">Nenhum cliente encontrado para "${escapeHtml(rawQuery)}"</h4>
            <p style="color: var(--ink-secondary); font-size: 0.92rem; margin-bottom: 16px;">
              Verifique se digitou corretamente o CPF, CNPJ ou Nome cadastrado, ou solicite sua 2ª via pelo nosso WhatsApp Financeiro.
            </p>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, Pilter Tecnologia! Gostaria de solicitar a 2ª via da minha fatura. Meus dados: ' + rawQuery)}"
               target="_blank" rel="noopener" class="btn btn-outline btn-sm">
              <span>Solicitar 2ª Via pelo WhatsApp</span>
            </a>
          </div>
        `;
        return;
      }

      if (!data.invoices || data.invoices.length === 0) {
        const custNames = data.customers.map((c) => escapeHtml(c.name)).join(', ');
        resultsArea.innerHTML = `
          <div class="invoice-empty">
            <h4 style="font-family: var(--font-display); font-size: 1.15rem; margin-bottom: 6px;">Tudo em dia para ${custNames}!</h4>
            <p style="color: var(--ink-secondary); font-size: 0.92rem;">
              Não encontramos nenhuma fatura pendente ou vencida em aberto para este cadastro no momento.
            </p>
          </div>
        `;
        return;
      }

      const itemsHtml = data.invoices
        .map((inv) => {
          const isOverdue = inv.status === 'OVERDUE';
          const statusLabel = isOverdue ? 'VENCIDA' : 'EM ABERTO';
          const statusClass = isOverdue ? 'status-overdue' : 'status-pending';
          const primaryLink = inv.invoiceUrl || inv.bankSlipUrl || '#';

          return `
            <div class="invoice-item">
              <div class="invoice-main-info">
                <div class="invoice-top-row">
                  <span class="invoice-status-badge ${statusClass}">${statusLabel}</span>
                  <span class="mono-text text-muted">${escapeHtml(inv.customerName)} ${inv.customerDoc ? '• ' + escapeHtml(inv.customerDoc) : ''}</span>
                </div>
                <div class="invoice-desc">${escapeHtml(inv.description)}</div>
                <div class="invoice-submeta">
                  Fatura Nº ${escapeHtml(inv.invoiceNumber || inv.id)} • Forma: ${escapeHtml(inv.billingType || 'Boleto / Pix')}
                </div>
              </div>

              <div class="invoice-price-block">
                <span class="invoice-amount">${formatCurrencyBRL(inv.value)}</span>
                <span class="invoice-due">Vencimento: <strong>${formatDateBR(inv.dueDate)}</strong></span>
              </div>

              <div class="invoice-actions">
                ${
                  inv.bankSlipUrl
                    ? `<a href="${escapeHtml(inv.bankSlipUrl)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
                        <span>Baixar Boleto PDF</span>
                      </a>`
                    : ''
                }
                <a href="${escapeHtml(primaryLink)}" target="_blank" rel="noopener" class="btn btn-dark btn-sm">
                  <span>Abrir Fatura / Pix</span>
                </a>
              </div>
            </div>
          `;
        })
        .join('');

      resultsArea.innerHTML = `
        <div class="invoice-customer-banner">
          <span style="font-size: 0.9rem; font-weight: 600;">
            Encontramos <strong>${data.invoices.length}</strong> fatura(s) em aberto:
          </span>
          <span class="mono-text text-muted">CLIQUE EM "ABRIR FATURA / PIX" PARA PAGAR</span>
        </div>
        <div class="invoice-list">${itemsHtml}</div>
      `;
    } catch (err) {
      const isStaticFallback = err.message === 'STATIC_HOST_FALLBACK' || err.name === 'SyntaxError';
      if (isStaticFallback) {
        resultsArea.innerHTML = `
          <div class="invoice-empty">
            <h4 style="font-family: var(--font-display); font-size: 1.15rem; margin-bottom: 6px;">Atendimento Rápido de 2ª Via — Pilter Tecnologia</h4>
            <p style="color: var(--ink-secondary); font-size: 0.92rem; margin-bottom: 16px;">
              Identificamos sua solicitação para <strong>"${escapeHtml(rawQuery)}"</strong>. Clique no botão abaixo para receber seu Boleto ou código Pix atualizado imediatamente pelo nosso WhatsApp Financeiro:
            </p>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, Financeiro da Pilter Tecnologia! Gostaria de receber a 2ª via de fatura (Boleto/Pix) para o CPF/CNPJ ou Empresa: ' + rawQuery)}"
               target="_blank" rel="noopener" class="btn btn-dark btn-sm">
              <span>Receber 2ª Via Agora no WhatsApp</span>
            </a>
          </div>
        `;
      } else {
        resultsArea.innerHTML = `
          <div class="invoice-error-box">
            <strong style="display: block; margin-bottom: 6px;">Aviso na consulta automática</strong>
            <p style="font-size: 0.9rem; margin-bottom: 14px;">${escapeHtml(err.message)}</p>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, Pilter Tecnologia! Preciso retirar a 2ª via de fatura para: ' + rawQuery)}"
               target="_blank" rel="noopener" class="btn btn-dark btn-sm">
              <span>Retirar 2ª Via pelo WhatsApp</span>
            </a>
          </div>
        `;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
      }
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  });
}

/**
 * LGPD Compliance Engine:
 * - Cookie Consent Banner (Accept All / Essential Only / Reopen Preferences)
 * - Legal Modals (Política de Privacidade, Termos de Uso, Direitos do Titular Art. 18)
 * - Data Subject Request (DSAR) submission to DPO channel
 */
function initLgpdCompliance() {
  const cookieBanner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('cookieAcceptBtn');
  const essentialBtn = document.getElementById('cookieEssentialBtn');
  const reopenBtn = document.getElementById('reopenCookiesBtn');

  const CONSENT_KEY = 'pilter_lgpd_consent_v1';

  if (cookieBanner && !localStorage.getItem(CONSENT_KEY)) {
    cookieBanner.hidden = false;
  }

  function saveConsent(level) {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({
        level,
        company: 'Pilter Tecnologia LTDA',
        cnpj: '11.040.665/0001-45',
        timestamp: new Date().toISOString()
      })
    );
    if (cookieBanner) {
      cookieBanner.hidden = true;
    }
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => saveConsent('accepted_all'));
  }

  if (essentialBtn) {
    essentialBtn.addEventListener('click', () => saveConsent('essential_only'));
  }

  if (reopenBtn && cookieBanner) {
    reopenBtn.addEventListener('click', () => {
      cookieBanner.hidden = false;
    });
  }

  // Open Modals
  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-open-modal');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.hidden = false;
      }
    });
  });

  // Close Modals
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const backdrop = btn.closest('.lgpd-modal-backdrop');
      if (backdrop) {
        backdrop.hidden = true;
      }
    });
  });

  document.querySelectorAll('.lgpd-modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.hidden = true;
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.lgpd-modal-backdrop').forEach((b) => {
        b.hidden = true;
      });
    }
  });

  // LGPD Art. 18 Data Subject Request Form
  const lgpdRequestForm = document.getElementById('lgpdRequestForm');
  if (lgpdRequestForm) {
    lgpdRequestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('lgpdNome')?.value.trim() || '';
      const doc = document.getElementById('lgpdDoc')?.value.trim() || '';
      const tipo = document.getElementById('lgpdTipo')?.value || '';

      const msg = [
        'Olá, Encarregado de Dados (DPO) da *Pilter Tecnologia LTDA (CNPJ 11.040.665/0001-45)*!',
        'Gostaria de registrar uma solicitação formal nos termos do Art. 18 da LGPD:',
        '',
        `*Titular:* ${nome}`,
        `*CPF/CNPJ:* ${doc}`,
        `*Requerimento:* ${tipo}`
      ].join('\n');

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }
}

/**
 * Creative & Fun IT Consulting Animations:
 * 1. Hero Live NOC Ticker + Interactive "Simular Crise de TI" button
 * 2. "Sem TI (Caos)" vs "Com Pilter (Paz 360°)" interactive toggle
 * 3. Smooth Scroll Reveal & Animated KPI Counters
 */
function initTiConsultingAnimations() {
  // --- 1. Live NOC Console & Crisis Simulator ---
  const consoleEl = document.getElementById('tiLiveConsole');
  const badgeEl = document.getElementById('consoleBadge');
  const msgEl = document.getElementById('consoleMsg');
  const crisisBtn = document.getElementById('simulateCrisisBtn');
  const heroStatusText = document.getElementById('heroLiveStatusText');

  const idleFeed = [
    { badge: 'NOC ATIVO', msg: 'Monitorando servidores, firewall, links e Wi-Fi corporativo em tempo real...' },
    { badge: 'BACKUP OK', msg: 'Cópia de segurança 3-2-1 verificada na nuvem — 0 arquivos pendentes.' },
    { badge: 'FIREWALL', msg: '14 tentativas de varredura externa bloqueadas silenciosamente na última hora.' },
    { badge: 'WI-FI 6/7', msg: 'Rede corporativa operando com latência de 1.7ms e 0% de perda de pacotes.' }
  ];

  const crises = [
    {
      alert: 'ALERTA: Sexta-feira 17h55 — alguém tropeçou no cabo do servidor principal!',
      fixing: 'PILTER ATUANDO: Acionando failover automático + link de contingência em 1.2s...',
      fixed: 'RESOLVIDO! Operação mantida sem ninguém perceber. Bom fim de semana!'
    },
    {
      alert: 'ALERTA: Colaborador clicou em "Boleto_Urgente_Final_v2.exe" no e-mail!',
      fixing: 'PILTER ATUANDO: Firewall isolando estação + antivírus gerenciado neutralizando ameaça...',
      fixed: 'BLINDADO! Ransomware bloqueado antes de criptografar um único arquivo.'
    },
    {
      alert: 'ALERTA: "A internet tá lenta!" — 80 pessoas conectadas na reunião da diretoria.',
      fixing: 'PILTER ATUANDO: Balanceando banda via QoS e priorizando videoconferência e ERP...',
      fixed: 'ESTABILIZADO! Latência em 1.8ms e vídeo em 4K rodando liso.'
    },
    {
      alert: 'ALERTA: Rompimento de fibra na rua derrubou a operadora local!',
      fixing: 'PILTER ATUANDO: Comutando tráfego para rota óptica redundante + contingência Satélite...',
      fixed: 'ZERO PARADA! Sistemas, PDVs e telefonia VoIP 100% online.'
    }
  ];

  let idleIdx = 0;
  let crisisIdx = 0;
  let isSimulating = false;

  if (consoleEl && badgeEl && msgEl) {
    setInterval(() => {
      if (isSimulating) return;
      idleIdx = (idleIdx + 1) % idleFeed.length;
      badgeEl.textContent = idleFeed[idleIdx].badge;
      msgEl.textContent = idleFeed[idleIdx].msg;
    }, 5500);
  }

  if (crisisBtn && consoleEl && badgeEl && msgEl) {
    crisisBtn.addEventListener('click', () => {
      if (isSimulating) return;
      isSimulating = true;
      crisisBtn.disabled = true;

      const scenario = crises[crisisIdx % crises.length];
      crisisIdx++;

      // Stage 1: Crisis Alert
      consoleEl.classList.remove('state-fixing', 'state-fixed');
      consoleEl.classList.add('state-crisis');
      badgeEl.textContent = 'CRISE DETECTADA';
      msgEl.textContent = scenario.alert;
      if (heroStatusText) heroStatusText.textContent = 'ALERTA RECEBIDO NO NOC';

      // Stage 2: Pilter Acting
      setTimeout(() => {
        consoleEl.classList.remove('state-crisis');
        consoleEl.classList.add('state-fixing');
        badgeEl.textContent = 'PILTER RESOLVENDO';
        msgEl.textContent = scenario.fixing;
        if (heroStatusText) heroStatusText.textContent = 'MITIGAÇÃO AUTOMÁTICA...';
      }, 1500);

      // Stage 3: Resolved!
      setTimeout(() => {
        consoleEl.classList.remove('state-fixing');
        consoleEl.classList.add('state-fixed');
        badgeEl.textContent = 'BLINDADO ✓';
        msgEl.textContent = scenario.fixed;
        if (heroStatusText) heroStatusText.textContent = 'TI & REDE OPERACIONAL 100%';
        crisisBtn.disabled = false;
      }, 3300);

      // Stage 4: Return to calm state
      setTimeout(() => {
        consoleEl.classList.remove('state-fixed');
        isSimulating = false;
      }, 7200);
    });
  }

  // --- 2. "Sem TI (Caos)" vs "Com Pilter (Paz 360°)" Toggle ---
  const modeCard = document.getElementById('pilterModeCard');
  if (modeCard) {
    const modeBtns = modeCard.querySelectorAll('[data-set-mode]');
    const headerLabel = document.getElementById('modeHeaderLabel');
    const emojiEl = document.getElementById('modeEmoji');
    const quoteEl = document.getElementById('modeQuote');
    const bar1Label = document.getElementById('bar1Label');
    const bar1Val = document.getElementById('bar1Val');
    const bar1Fill = document.getElementById('bar1Fill');
    const bar2Label = document.getElementById('bar2Label');
    const bar2Val = document.getElementById('bar2Val');
    const bar2Fill = document.getElementById('bar2Fill');
    const badgesEl = document.getElementById('modeBadges');

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-set-mode');
        modeCard.setAttribute('data-mode', mode);
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));

        if (mode === 'chaos') {
          if (headerLabel) headerLabel.textContent = 'TI NO IMPROVISO • 4 ALERTAS';
          if (emojiEl) emojiEl.textContent = '🔥';
          if (quoteEl) quoteEl.textContent = '"Alguém reinicia o roteador! Cadê o backup? Acho que tava no pen drive..."';
          if (bar1Label) bar1Label.textContent = 'Estabilidade da Rede';
          if (bar1Val) bar1Val.textContent = '34%';
          if (bar1Fill) bar1Fill.style.width = '34%';
          if (bar2Label) bar2Label.textContent = 'Proteção & Backup Real';
          if (bar2Val) bar2Val.textContent = '12%';
          if (bar2Fill) bar2Fill.style.width = '12%';
          if (badgesEl) {
            badgesEl.innerHTML =
              '<div class="route-chip">⚠️ Rack Macarronada</div>' +
              '<div class="route-chip">⏳ Sem SLA de Suporte</div>';
          }
        } else {
          if (headerLabel) headerLabel.textContent = 'GOVERNANÇA & NOC TI 360°';
          if (emojiEl) emojiEl.textContent = '🛡️';
          if (quoteEl) quoteEl.textContent = 'Sexta-feira 17h55 e tudo rodando liso. Zero chamados críticos!';
          if (bar1Label) bar1Label.textContent = 'Estabilidade & Monitoramento';
          if (bar1Val) bar1Val.textContent = '99.98%';
          if (bar1Fill) bar1Fill.style.width = '100%';
          if (bar2Label) bar2Label.textContent = 'Blindagem & Backup Automático';
          if (bar2Val) bar2Val.textContent = '100%';
          if (bar2Fill) bar2Fill.style.width = '100%';
          if (badgesEl) {
            badgesEl.innerHTML =
              '<div class="route-chip"><i data-lucide="shield-check"></i> Firewall &amp; Backup Cloud</div>' +
              '<div class="route-chip"><i data-lucide="server-cog"></i> Help Desk &amp; Servidores</div>';
            if (window.lucide) window.lucide.createIcons();
          }
        }
      });
    });
  }

  // --- 3. Smooth Scroll Reveal Entrance ---
  const revealTargets = document.querySelectorAll('.bento-card, .metric-card, .why-card, .simulator-card, .invoice-portal-card');
  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    revealTargets.forEach((el) => el.classList.add('reveal-item'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealTargets.forEach((el) => io.observe(el));
  }
}
