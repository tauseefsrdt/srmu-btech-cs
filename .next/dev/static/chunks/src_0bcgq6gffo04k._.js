(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/GclidCapture.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GclidCapture
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$gclid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/gclid.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function GclidCapture() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GclidCapture.useEffect": ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$gclid$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["captureGclidFromUrl"])();
        }
    }["GclidCapture.useEffect"], []);
    return null;
}
_s(GclidCapture, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = GclidCapture;
var _c;
__turbopack_context__.k.register(_c, "GclidCapture");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ReduxProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ReduxProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/index.ts [app-client] (ecmascript)");
'use client';
;
;
;
function ReduxProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["store"],
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ReduxProvider.tsx",
        lineNumber: 8,
        columnNumber: 10
    }, this);
}
_c = ReduxProvider;
var _c;
__turbopack_context__.k.register(_c, "ReduxProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/btechCsePrograms.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getActiveBTechCsePrograms",
    ()=>getActiveBTechCsePrograms,
    "isBTechComputerScience",
    ()=>isBTechComputerScience
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/coreServicesApi.ts [app-client] (ecmascript)");
;
function isActiveProgram(value) {
    if (typeof value !== 'object' || value === null) return false;
    return 'academicProgramId' in value && typeof value.academicProgramId === 'number' && 'name' in value && typeof value.name === 'string';
}
function isBTechComputerScience(program) {
    return /\bB\.?\s*Tech\b/i.test(program.name) && (/\bCSE\b/i.test(program.name) || /Computer Science/i.test(program.name));
}
async function getActiveBTechCsePrograms(careerId, signal) {
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPublicCoreData"])(`getAllActiveProgram/${encodeURIComponent(careerId)}`, signal);
    if (!Array.isArray(data) || !data.every(isActiveProgram)) {
        throw new Error('Admissions service returned an unexpected programs response.');
    }
    return data.filter(isBTechComputerScience);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/coreServicesApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getPublicCoreData",
    ()=>getPublicCoreData
]);
const CORE_SERVICES_URL = 'https://crmservices.srmu.ac.in:7074/api/crm/public/core';
async function getPublicCoreData(endpoint, signal) {
    let response;
    try {
        response = await fetch(`${CORE_SERVICES_URL}/${endpoint}`, {
            headers: {
                Accept: 'application/json'
            },
            signal
        });
    } catch (error) {
        const reason = error instanceof Error ? error.message : 'Network request failed.';
        throw new Error(`Could not connect to the admissions service: ${reason}`, {
            cause: error
        });
    }
    if (!response.ok) {
        throw new Error(`Admissions service returned ${response.status} ${response.statusText} for ${endpoint}.`);
    }
    try {
        return await response.json();
    } catch (error) {
        const reason = error instanceof Error ? error.message : 'Invalid JSON response.';
        throw new Error(`Admissions service returned invalid data for ${endpoint}: ${reason}`, {
            cause: error
        });
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/get-allCareer-slice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllCareer",
    ()=>getAllCareer,
    "getAllCareerReducer",
    ()=>getAllCareerReducer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$btechCsePrograms$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/btechCsePrograms.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/coreServicesApi.ts [app-client] (ecmascript)");
;
;
;
const initialState = {
    allCareerData: [],
    isLoading: false,
    isError: null
};
function isActiveCareer(value) {
    if (typeof value !== 'object' || value === null) return false;
    return 'academicCareerId' in value && typeof value.academicCareerId === 'number' && 'description' in value && typeof value.description === 'string';
}
const getAllCareer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('getAllCareerData', async (_, { rejectWithValue, signal })=>{
    try {
        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPublicCoreData"])('getAllActiveCareer');
        if (!Array.isArray(data) || !data.every(isActiveCareer)) {
            return rejectWithValue('Admissions service returned an unexpected program types response.');
        }
        const careersWithPrograms = await Promise.all(data.map(async (career)=>({
                career,
                programs: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$btechCsePrograms$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getActiveBTechCsePrograms"])(String(career.academicCareerId), signal)
            })));
        return careersWithPrograms.filter(({ programs })=>programs.length > 0).map(({ career })=>career);
    } catch (error) {
        return rejectWithValue(error instanceof Error ? error.message : 'Unable to load program types.');
    }
});
const getAllCareerSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'coreCareer-details',
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(getAllCareer.pending, (state)=>{
            state.isLoading = true;
            state.isError = null;
        }).addCase(getAllCareer.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.allCareerData = action.payload;
        }).addCase(getAllCareer.rejected, (state, action)=>{
            state.isLoading = false;
            state.isError = action.payload ?? action.error.message ?? 'Unable to load program types.';
        });
    }
});
const getAllCareerReducer = getAllCareerSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/get-allCity-byStateId-slice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllCityByStateId",
    ()=>getAllCityByStateId,
    "getAllCityByStateIdReducer",
    ()=>getAllCityByStateIdReducer,
    "resetCityDataByStateId",
    ()=>resetCityDataByStateId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/coreServicesApi.ts [app-client] (ecmascript)");
;
;
const initialState = {
    getCityDataByStateId: [],
    stateId: null,
    requestId: null,
    isLoading: false,
    isError: null
};
function isActiveCity(value) {
    if (typeof value !== 'object' || value === null) return false;
    return 'coreCityId' in value && typeof value.coreCityId === 'number' && 'name' in value && typeof value.name === 'string';
}
const getAllCityByStateId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('getCity-byId', async (stateId, { rejectWithValue, signal })=>{
    try {
        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPublicCoreData"])(`getAllActiveCityByStateId/${encodeURIComponent(stateId)}`, signal);
        if (!Array.isArray(data) || !data.every(isActiveCity)) {
            return rejectWithValue('Admissions service returned an unexpected cities response.');
        }
        return data;
    } catch (error) {
        return rejectWithValue(error instanceof Error ? error.message : 'Unable to load cities.');
    }
});
const getAllCityByStateIdSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'get-AllStateByid',
    initialState,
    reducers: {
        resetCityDataByStateId: (state)=>{
            state.getCityDataByStateId = [];
            state.stateId = null;
            state.requestId = null;
            state.isLoading = false;
            state.isError = null;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(getAllCityByStateId.pending, (state, action)=>{
            state.getCityDataByStateId = [];
            state.stateId = action.meta.arg;
            state.requestId = action.meta.requestId;
            state.isLoading = true;
            state.isError = null;
        }).addCase(getAllCityByStateId.fulfilled, (state, action)=>{
            if (state.requestId !== action.meta.requestId) return;
            state.isLoading = false;
            state.getCityDataByStateId = action.payload;
        }).addCase(getAllCityByStateId.rejected, (state, action)=>{
            if (state.requestId !== action.meta.requestId) return;
            state.isLoading = false;
            state.isError = action.payload ?? action.error.message ?? 'Unable to load cities.';
        });
    }
});
const { resetCityDataByStateId } = getAllCityByStateIdSlice.actions;
const getAllCityByStateIdReducer = getAllCityByStateIdSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/get-allState-slice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllState",
    ()=>getAllState,
    "getAllStateReducer",
    ()=>getAllStateReducer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/coreServicesApi.ts [app-client] (ecmascript)");
;
;
const initialState = {
    allStateData: [],
    isLoading: false,
    isError: null
};
function isActiveState(value) {
    if (typeof value !== 'object' || value === null) return false;
    return 'coreStateId' in value && typeof value.coreStateId === 'number' && 'name' in value && typeof value.name === 'string';
}
const getAllState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('getAllStateData', async (_, { rejectWithValue })=>{
    try {
        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$coreServicesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPublicCoreData"])('getAllActiveState');
        if (!Array.isArray(data) || !data.every(isActiveState)) {
            return rejectWithValue('Admissions service returned an unexpected states response.');
        }
        return data;
    } catch (error) {
        return rejectWithValue(error instanceof Error ? error.message : 'Unable to load states.');
    }
});
const getAllStateSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'coreState-details',
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(getAllState.pending, (state)=>{
            state.isLoading = true;
            state.isError = null;
        }).addCase(getAllState.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.allStateData = action.payload;
        }).addCase(getAllState.rejected, (state, action)=>{
            state.isLoading = false;
            state.isError = action.payload ?? action.error.message ?? 'Unable to load states.';
        });
    }
});
const getAllStateReducer = getAllStateSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/get-allprogram-byCareerId-slice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllProgramByCareerId",
    ()=>getAllProgramByCareerId,
    "getAllProgramByCareerIdReducer",
    ()=>getAllProgramByCareerIdReducer,
    "resetProgramDataByCareerId",
    ()=>resetProgramDataByCareerId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$btechCsePrograms$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/btechCsePrograms.ts [app-client] (ecmascript)");
;
;
const initialState = {
    getProgramDataByCareerId: [],
    careerId: null,
    requestId: null,
    isLoading: false,
    isError: null
};
const getAllProgramByCareerId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('getProgram-byCareerId', async (careerId, { rejectWithValue, signal })=>{
    try {
        return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$btechCsePrograms$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getActiveBTechCsePrograms"])(careerId, signal);
    } catch (error) {
        return rejectWithValue(error instanceof Error ? error.message : 'Unable to load programs.');
    }
});
const getAllProgramByCareerIdSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'get-AllProgram-byCareerId',
    initialState,
    reducers: {
        resetProgramDataByCareerId: (state)=>{
            state.getProgramDataByCareerId = [];
            state.careerId = null;
            state.requestId = null;
            state.isLoading = false;
            state.isError = null;
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(getAllProgramByCareerId.pending, (state, action)=>{
            state.getProgramDataByCareerId = [];
            state.careerId = action.meta.arg;
            state.requestId = action.meta.requestId;
            state.isLoading = true;
            state.isError = null;
        }).addCase(getAllProgramByCareerId.fulfilled, (state, action)=>{
            if (state.requestId !== action.meta.requestId) return;
            state.isLoading = false;
            state.getProgramDataByCareerId = action.payload;
        }).addCase(getAllProgramByCareerId.rejected, (state, action)=>{
            if (state.requestId !== action.meta.requestId) return;
            state.isLoading = false;
            state.isError = action.payload ?? action.error.message ?? 'Unable to load programs.';
        });
    }
});
const { resetProgramDataByCareerId } = getAllProgramByCareerIdSlice.actions;
const getAllProgramByCareerIdReducer = getAllProgramByCareerIdSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "store",
    ()=>store
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$root$2f$RootReducer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/root/RootReducer.ts [app-client] (ecmascript)");
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$root$2f$RootReducer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rootReducer"]
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/root/RootReducer.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "rootReducer",
    ()=>rootReducer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allCareer$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/get-allCareer-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allCity$2d$byStateId$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/get-allCity-byStateId-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allprogram$2d$byCareerId$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/get-allprogram-byCareerId-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allState$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/get-allState-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$submission$2f$admission$2d$submission$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/submission/admission-submission-slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$uiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/uiSlice.ts [app-client] (ecmascript)");
;
;
;
;
;
;
const rootReducer = {
    ui: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$uiSlice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    getAllStateData: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allState$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAllStateReducer"],
    getAllCareerData: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allCareer$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAllCareerReducer"],
    getAllCityByStateId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allCity$2d$byStateId$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAllCityByStateIdReducer"],
    getAllProgramByCareerIdData: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$get$2d$allprogram$2d$byCareerId$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAllProgramByCareerIdReducer"],
    createEnquiryForAddmission: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$submission$2f$admission$2d$submission$2d$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["submissionForAdmissionReducer"]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/submission/admission-submission-slice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "submissionForAdmission",
    ()=>submissionForAdmission,
    "submissionForAdmissionReducer",
    ()=>submissionForAdmissionReducer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    isLoading: false,
    isError: null
};
const RMQ_SUBMISSION_URL = 'https://crmservices.srmu.ac.in:4040/rmq/v1/internalLeadCapture';
async function getResponseError(response) {
    const body = await response.text();
    if (body) {
        try {
            const data = JSON.parse(body);
            if (typeof data === 'object' && data !== null) {
                if ('error' in data && typeof data.error === 'string') return data.error;
                if ('message' in data && typeof data.message === 'string') return data.message;
            }
        } catch  {
            return body.slice(0, 500);
        }
    }
    return `Request failed with status ${response.status}.`;
}
const submissionForAdmission = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('admission-submission', async (lead, { rejectWithValue, signal })=>{
    try {
        const response = await fetch(RMQ_SUBMISSION_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },
            body: JSON.stringify(lead),
            signal
        });
        if (!response.ok) {
            return rejectWithValue(await getResponseError(response));
        }
    } catch (error) {
        return rejectWithValue(error instanceof Error ? error.message : 'Unable to submit your enquiry.');
    }
});
const admissionSubmissionSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'admission-submission',
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(submissionForAdmission.pending, (state)=>{
            state.isLoading = true;
            state.isError = null;
        }).addCase(submissionForAdmission.fulfilled, (state)=>{
            state.isLoading = false;
        }).addCase(submissionForAdmission.rejected, (state, action)=>{
            state.isLoading = false;
            state.isError = action.payload ?? action.error.message ?? 'Unable to submit your enquiry.';
        });
    }
});
const submissionForAdmissionReducer = admissionSubmissionSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/uiSlice.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "selectProgram",
    ()=>selectProgram,
    "selectSpecialization",
    ()=>selectSpecialization
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const initialState = {
    selectedSpecialization: null,
    selectedProgram: 0
};
const uiSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'ui',
    initialState,
    reducers: {
        selectSpecialization (state, action) {
            state.selectedSpecialization = action.payload;
        },
        selectProgram (state, action) {
            state.selectedProgram = action.payload;
        }
    }
});
const { selectProgram, selectSpecialization } = uiSlice.actions;
const __TURBOPACK__default__export__ = uiSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/gclid.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "captureGclidFromUrl",
    ()=>captureGclidFromUrl,
    "getStoredGclid",
    ()=>getStoredGclid
]);
const GCLID_STORAGE_KEY = 'gclid';
function getStoredGclid() {
    try {
        return window.sessionStorage.getItem(GCLID_STORAGE_KEY) ?? '';
    } catch (error) {
        console.error('Unable to read GCLID from session storage.', error);
        return '';
    }
}
function captureGclidFromUrl() {
    const gclid = new URLSearchParams(window.location.search).get('gclid');
    if (gclid) {
        try {
            window.sessionStorage.setItem(GCLID_STORAGE_KEY, gclid);
        } catch (error) {
            console.error('Unable to store GCLID in session storage.', error);
        }
    }
    return getStoredGclid();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0bcgq6gffo04k._.js.map