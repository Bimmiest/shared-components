<script lang="ts">
  import Badge from '../src/Badge.svelte';
  import Button from '../src/Button.svelte';
  import Icon from '../src/Icon.svelte';
  import Panel from '../src/Panel.svelte';
  import Tabs from '../src/Tabs.svelte';
  import { PAIRS } from '../src/contrast.ts';
  import { ICON_PATHS, type IconName } from '../src/icons.ts';

  const THEMES = [
    { value: 'system', label: 'System' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ];
  const ICONS = Object.keys(ICON_PATHS) as IconName[];

  let theme = $state('system');
  let view = $state('one');

  $effect(() => {
    if (theme === 'system') delete document.documentElement.dataset['theme'];
    else document.documentElement.dataset['theme'] = theme;
  });
</script>

<main>
  <h1>shared-components</h1>

  <Tabs
    label="Theme"
    value={theme}
    options={THEMES}
    onchange={(next: string) => {
      theme = next;
    }}
  >
    {#snippet panel()}
      <div class="grid">
        <Panel title="Badge">
          <div class="row">
            <Badge tone="live" dot>Running</Badge>
            <Badge tone="mark" icon="flag">Needs you</Badge>
            <Badge tone="danger" icon="stop">Stopped</Badge>
            <Badge icon="incomplete">Incomplete</Badge>
            <Badge icon="check">In order</Badge>
            <Badge tone="critical">Critical</Badge>
            <Badge tone="tint">Selected</Badge>
          </div>
        </Panel>

        <Panel title="Button">
          <div class="row">
            <Button tone="primary" icon="check">Save</Button>
            <Button>Cancel</Button>
            <Button tone="danger" icon="trash">Delete</Button>
            <Button tone="quiet">Show all</Button>
            <Button icon="edit" iconOnly>Edit</Button>
            <Button disabled>Disabled</Button>
            <Button href="#icons" icon="next">Link</Button>
          </div>
        </Panel>

        <Panel title="Panel" glyph="database" tone="danger">
          {#snippet actions()}<Button tone="quiet" icon="more" iconOnly>More</Button>{/snippet}
          <p>With a glyph, an action and the danger edge.</p>
        </Panel>

        <Panel title="Tabs">
          <Tabs
            label="View"
            value={view}
            options={[
              { value: 'one', label: 'One' },
              { value: 'two', label: 'Two' },
              { value: 'three', label: 'Three', disabled: true },
            ]}
            onchange={(next: string) => {
              view = next;
            }}
          >
            {#snippet panel(value: string)}<p>{value}</p>{/snippet}
          </Tabs>
        </Panel>
      </div>

      <Panel title="Colour">
        <div class="pairs">
          {#each PAIRS as { fore, back, where } (where)}
            <div class="pair" style:color="var(--{fore})" style:background="var(--{back})">{fore} / {back}</div>
          {/each}
        </div>
      </Panel>

      <Panel title="Icon" id="icons">
        <div class="icons">
          {#each ICONS as name (name)}
            <div class="icon"><Icon {name} size={22} />{name}</div>
          {/each}
        </div>
      </Panel>
    {/snippet}
  </Tabs>
</main>

<style>
  main {
    padding: 24px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
    gap: 16px;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .pairs,
  .icons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 8px;
    width: 100%;
  }
  .pair {
    padding: 10px 12px;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    font-size: var(--text-sm);
  }
  .icons {
    grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  }
  .icon {
    display: grid;
    justify-items: center;
    gap: 8px;
    padding: 12px 4px;
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }
</style>
