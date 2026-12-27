export { h, render, Fragment, Component, createContext, cloneElement, toChildArray, createRef } from 'preact';
export { useState, useReducer, useEffect, useLayoutEffect, useRef, useMemo, useCallback, useContext, useErrorBoundary, useId } from 'preact/hooks';
import { h } from 'preact'; import htm from 'htm';
export const html = htm.bind(h);
