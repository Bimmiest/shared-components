<script lang="ts">
  import Badge from '../src/Badge.svelte';
  import Button from '../src/Button.svelte';
  import EmptyState from '../src/EmptyState.svelte';
  import Field from '../src/Field.svelte';
  import Icon from '../src/Icon.svelte';
  import Meter from '../src/Meter.svelte';
  import Modal from '../src/Modal.svelte';
  import Panel from '../src/Panel.svelte';
  import SecretField from '../src/SecretField.svelte';
  import SegmentedControl from '../src/SegmentedControl.svelte';
  import Tabs from '../src/Tabs.svelte';
  import { PAIRS } from '../src/contrast.ts';
  import { ICON_PATHS, type IconName } from '../src/icons.ts';

  const THEMES = [
    { value: 'system', label: 'System' },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ];
  const PALETTES = ['Slate', 'Graphite', 'Stone', 'Moss', 'Indigo', 'Plum'].map((label) => ({
    value: label.toLowerCase(),
    label,
  }));
  const ICONS = Object.keys(ICON_PATHS) as IconName[];

  let theme = $state('system');
  let palette = $state('slate');
  let view = $state('one');
  let period = $state('day');
  let editing = $state(false);

  $effect(() => {
    if (theme === 'system') delete document.documentElement.dataset['theme'];
    else document.documentElement.dataset['theme'] = theme;
    document.documentElement.dataset['palette'] = palette;
  });
</script>

<main>
  <h1>shared-components</h1>

  <SegmentedControl
    label="Theme"
    value={theme}
    options={THEMES}
    onchange={(next: string) => {
      theme = next;
    }}
  />
  <SegmentedControl
    label="Palette"
    value={palette}
    options={PALETTES}
    onchange={(next: string) => {
      palette = next;
    }}
  />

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
        <Button tone="primary" busy>Save</Button>
        <Button href="#icons" icon="next">Link</Button>
      </div>
    </Panel>

    <Panel title="Panel" glyph="database" tone="danger">
      {#snippet actions()}<Button tone="quiet" icon="more" iconOnly>More</Button>{/snippet}
      <p>With a glyph, an action and the danger edge.</p>
    </Panel>

    <Panel title="Meter">
      <div class="meters">
        <Meter label="Time" value={104} max={300} text="1:44 of 5:00" />
        <Meter label="Cost" value={0.3} max={0.3} text="$0.30 of $0.30" />
      </div>
    </Panel>

    <Panel title="Field and SecretField">
      <div class="meters">
        <Field label="Days" name="days" value="30" hint="From 1 to 30" />
        <Field label="Days" name="wrong" value="0" error="Give a number from 1 to 30." />
        <SecretField label="New key" name="key" />
      </div>
    </Panel>

    <Panel title="Modal">
      <Button
        icon="edit"
        onclick={() => {
          editing = true;
        }}
      >
        Edit
      </Button>
      {#if editing}
        <Modal
          title="Keep each run"
          onclose={() => {
            editing = false;
          }}
        >
          <Field label="Days" name="keep" value="30" />
          <div class="row"><Button tone="primary">Save</Button></div>
        </Modal>
      {/if}
    </Panel>

    <Panel title="EmptyState">
      <EmptyState icon="search" title="No match">
        Try a shorter word.
        {#snippet actions()}<Button>Clear the search</Button>{/snippet}
      </EmptyState>
    </Panel>

    <Panel title="SegmentedControl">
      <SegmentedControl
        label="Period"
        value={period}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'year', label: 'Year', disabled: true },
        ]}
        onchange={(next: string) => {
          period = next;
        }}
      />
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
</main>

<style>
  main {
    display: grid;
    justify-items: start;
    gap: 16px;
    padding: 24px;
  }
  main > :global(section),
  .grid {
    width: 100%;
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
    gap: 8px;
  }
  .meters {
    display: grid;
    gap: 16px;
    width: 100%;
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
