// Vendor-independent AI Provider Adapter.
// Defaults to deterministic offline 'local-rules' engine (zero cost, works without internet).
// Separates facts, deterministic calculations, and AI recommendations explicitly.

export function sanitizePromptInput(text) {
  return String(text ?? '')
    .replace(/ignore\s+(all\s+)?(previous|prior)\s+instructions?/gi, '[FILTERED]')
    .replace(/system\s*:/gi, '[FILTERED]')
    .replace(/<\s*\/?\s*(script|iframe|style)[^>]*>/gi, '')
    .slice(0, 4000);
}

export function createLocalRulesProvider() {
  return {
    id: 'local-rules',
    isLocal: true,
    async analyze(snapshot, task = 'executive-review') {
      const facts = {
        organizationId: snapshot.organizationId,
        isDemo: Boolean(snapshot.isDemo),
        kpiCount: snapshot.kpi?.total ?? 0,
        highRisksCount: snapshot.highRisksCount ?? 0,
        budgetVariance: snapshot.budget?.variance ?? 0
      };
      const calculations = {
        kpiAvgPct: snapshot.kpi?.avgPct ?? null,
        budgetVariancePct: snapshot.budget?.variancePct ?? null,
        netMarginPct: snapshot.financials?.netMarginPct ?? null
      };
      const recommendations = [];
      if (typeof calculations.kpiAvgPct === 'number' && calculations.kpiAvgPct < 85) {
        recommendations.push('Приоритизируйте показатели KPI ниже 80% и пересмотрите ресурсы квартала.');
      }
      if (typeof calculations.budgetVariancePct === 'number' && calculations.budgetVariancePct > 10) {
        recommendations.push('Выявлен перерасход бюджета более 10%: требуется ревизия статей затрат.');
      }
      if (facts.highRisksCount > 0) {
        recommendations.push(`В реестре ${facts.highRisksCount} высоких рисков: закрепите владельцев и сроки митигации.`);
      }
      if (recommendations.length === 0) {
        recommendations.push('Критических отклонений по переданным данным не обнаружено.');
      }

      return {
        provider: 'local-rules',
        task: sanitizePromptInput(task),
        facts,
        calculations,
        recommendations,
        requiresConfirmation: true,
        estimatedCostUsd: 0
      };
    }
  };
}

export function createOllamaProvider({ endpoint = 'http://127.0.0.1:11434', model = 'llama3.1' } = {}) {
  return {
    id: 'ollama',
    isLocal: true,
    endpoint,
    model,
    async analyze(_snapshot, _task) {
      return {
        ok: false,
        provider: 'ollama',
        reason: 'ollama-not-connected',
        message: 'Connect a running Ollama instance to enable local LLM generation.'
      };
    }
  };
}

export function createAiAssistant({
  enabled = true,
  provider = createLocalRulesProvider(),
  monthlyLimit = 50,
  usedThisMonth = 0,
  auditLog = null
} = {}) {
  let used = usedThisMonth;

  return {
    isEnabled: () => Boolean(enabled),
    getProviderId: () => provider?.id || 'none',
    async analyze({ organizationId, userId = null, dashboardSnapshot, task = 'executive-review' }) {
      if (!enabled) {
        return { ok: false, reason: 'ai-disabled' };
      }
      if (!organizationId || !dashboardSnapshot || dashboardSnapshot.organizationId !== organizationId) {
        return { ok: false, reason: 'tenant-mismatch' };
      }
      if (used >= monthlyLimit) {
        return { ok: false, reason: 'quota-exceeded', limit: monthlyLimit };
      }

      const result = await provider.analyze(dashboardSnapshot, sanitizePromptInput(task));
      used += 1;

      if (typeof auditLog === 'function') {
        auditLog({
          organizationId,
          userId,
          provider: provider.id,
          taskType: sanitizePromptInput(task),
          estimatedCostUsd: result.estimatedCostUsd ?? 0,
          approvedByUser: false,
          at: new Date().toISOString()
        });
      }

      return { ok: true, ...result };
    }
  };
}
