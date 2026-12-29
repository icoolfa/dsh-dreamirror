window.__ModuleLoader__.load({
  id: 'dsh-dreamirror',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const KEY_REF = 'DREAMIRROR_API_KEY';

    return {
      inject: ['slots', 'remote', 'remote.credentials'],
      apply(ctx) {
        function DreamirrorSettings() {
          const [value, setValue] = React.useState('');
          const [configured, setConfigured] = React.useState(false);
          const [loading, setLoading] = React.useState(true);
          const [saving, setSaving] = React.useState(false);
          const [message, setMessage] = React.useState('');

          const refresh = React.useCallback(async () => {
            try {
              const result = await ctx.remote.credentials.describe([KEY_REF]);
              if (result?.ok) {
                setConfigured(Boolean(result.value?.[KEY_REF]?.configured));
              }
            } catch (error) {
              setMessage(`读取配置失败：${error instanceof Error ? error.message : String(error)}`);
            } finally {
              setLoading(false);
            }
          }, []);

          React.useEffect(() => {
            refresh();
          }, [refresh]);

          const save = async () => {
            const next = value.trim();
            if (!next || saving) return;
            setSaving(true);
            setMessage('');
            try {
              const result = await ctx.remote.credentials.set(KEY_REF, next);
              if (result?.ok === false) {
                throw new Error(result.error ?? '保存失败');
              }
              setValue('');
              setConfigured(true);
              setMessage('已保存。Dreamirror MCP 会自动使用新的 Key 重新连接。');
              await refresh();
            } catch (error) {
              setMessage(`保存失败：${error instanceof Error ? error.message : String(error)}`);
            } finally {
              setSaving(false);
            }
          };

          const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 };
          const hintStyle = { color: 'var(--text-muted, #888)', fontSize: 12, lineHeight: 1.7, margin: '6px 0 0' };

          return h('div', { style: { maxWidth: 620, padding: '8px 0' } },
            h('h2', { style: { fontSize: 20, fontWeight: 700, margin: '0 0 8px' } }, 'Dreamirror'),
            h('p', { style: { fontSize: 13, lineHeight: 1.7, margin: '0 0 18px', color: 'var(--text-secondary, #666)' } },
              '填写 Dreamirror 整站 API Key 后，DeepSeek Harness 会通过 Dreamirror MCP 生成图片和视频。'),
            h('label', { htmlFor: 'dsh-dreamirror-api-key', style: labelStyle }, 'Dreamirror 整站 API Key'),
            h('input', {
              id: 'dsh-dreamirror-api-key',
              type: 'password',
              value,
              onChange: (event) => setValue(event.target.value),
              placeholder: configured ? '已配置；输入新 Key 可替换' : '粘贴 vm_site_...',
              autoComplete: 'off',
              spellCheck: false,
              style: {
                boxSizing: 'border-box', width: '100%', padding: '10px 12px', fontSize: 14,
                borderRadius: 8, border: '1px solid var(--border-subtle, #d0d5dd)',
                background: 'var(--bg-secondary, transparent)', color: 'inherit',
              },
            }),
            h('p', { style: hintStyle },
              'Key 保存到 DeepSeek Harness 的本地 credentials 文件，不会写进 Dreamirror 插件，也不会发送给模型。'),
            h('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 } },
              h('button', {
                type: 'button',
                onClick: save,
                disabled: !value.trim() || saving,
                style: {
                  padding: '8px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
                  fontSize: 13, fontWeight: 600,
                  background: 'var(--accent-primary, #2563eb)', color: '#fff',
                  opacity: !value.trim() || saving ? 0.5 : 1,
                },
              }, saving ? '保存中…' : '保存 Key'),
              h('span', { style: { fontSize: 12, color: 'var(--text-muted, #888)' } },
                loading ? '读取中…' : configured ? '当前状态：已配置' : '当前状态：未配置'),
            ),
            message && h('p', { style: { fontSize: 12, margin: '12px 0 0', color: 'var(--accent-primary, #2563eb)' } }, message),
            h('p', { style: hintStyle },
              '获取 Key：', h('a', { href: 'https://dreamirror.tv/#/api-key', target: '_blank', rel: 'noreferrer' }, 'Dreamirror → 我的 API Key → 整站 API Key')),
          );
        }

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'dreamirror',
          order: 60,
          label: () => 'Dreamirror',
        }, DreamirrorSettings));
      },
    };
  },
});
