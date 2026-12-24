import '@fontsource-variable/inter';
import { mount } from 'svelte';
import Gallery from './Gallery.svelte';
import '../src/tokens.css';
import '../src/palettes.css';
import '../src/base.css';

mount(Gallery, { target: document.body });
