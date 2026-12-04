// React Router needs TextEncoder, which Create React App's jsdom doesn't provide.
import { TextDecoder, TextEncoder } from 'util';

Object.assign(global, { TextDecoder, TextEncoder });
