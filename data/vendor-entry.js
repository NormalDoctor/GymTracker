// What the app takes from Preact 10.29.8 and HTM 3.1.1. How app/js/vendor is made from it is in data/README.md.
export { h, render, Fragment, Component, createContext, cloneElement, toChildArray, createRef } from 'preact';
export { useState, useReducer, useEffect, useLayoutEffect, useRef, useMemo, useCallback, useContext, useErrorBoundary, useId } from 'preact/hooks';
import { h } from 'preact'; import htm from 'htm';
export const html = htm.bind(h);
