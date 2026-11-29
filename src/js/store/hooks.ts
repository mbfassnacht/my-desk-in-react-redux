import { useDispatch, useSelector } from "react-redux";
import type { Dispatch } from "@reduxjs/toolkit";
import type { Action } from "../actions/types";
import type { DeskState } from "../types";

// Typed versions of the react-redux hooks, used by every component.
export const useAppDispatch = useDispatch.withTypes<Dispatch<Action>>();
export const useAppSelector = useSelector.withTypes<DeskState>();
