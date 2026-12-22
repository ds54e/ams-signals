---
name: "cocotb"
aliases: []
description: "Python coroutine-based verification framework for driving and observing HDL designs, with managed tasks and an experimental pytest regression plugin. It supports AMS testbenches through compatible simulator interfaces and Python behavioral analog models; electrical solving requires a separate analog-capable simulator, and direct analog-domain access is limited."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited correction changes the executable nox release backport tool to find consumed newsfragments from the release branch fork point. The correction remains in current code."
  sources: ["development-implementation-20261018", "development-retained-20261018"]
  reviewedAt: '2026-10-18'
access: "BSD-3-Clause Python/C++ source and versioned releases; requires a supported external HDL simulator and compatible Python/native build setup. The 2.1 pytest plugin is opt-in and its API is experimental."
addedAt: "2026-09-05"
reviewedAt: '2026-12-22'
relations:
  - company: cadence
    kind: organization-named-in-source
    source: company-sponsors
  - company: siemens-eda
    kind: organization-named-in-source
    source: company-sponsors
  - company: synopsys
    kind: organization-named-in-source
    source: company-sponsors
sources:
  - id: "code"
    title: "Canonical cocotb repository"
    url: "https://github.com/cocotb/cocotb"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/cocotb/cocotb/blob/58bff2f084e918bb1a41c7ca570b18d16b6abfb4/README.md"
  - id: "implementation"
    title: "Reviewed implementation: src/cocotb/_bridge.py"
    url: "https://github.com/cocotb/cocotb/blob/58bff2f084e918bb1a41c7ca570b18d16b6abfb4/src/cocotb/_bridge.py"
  - id: "activity"
    title: "Propagate Python exceptions through GPI callbacks"
    url: "https://github.com/cocotb/cocotb/commit/ca64add11543021f36578fbc4731c94c9483c93f"
  - id: "website"
    title: "Official project documentation"
    url: "https://docs.cocotb.org/en/stable/"
    purpose: "official"
  - id: "activity-refresh"
    title: "Re-raise CancelledError in resume wrapper tasks"
    url: "https://github.com/cocotb/cocotb/commit/58bff2f084e918bb1a41c7ca570b18d16b6abfb4"
  - id: "review-20261011-1"
    title: "Reviewed implementation integration"
    url: "https://github.com/cocotb/cocotb/commit/ba39c198b8375d972be25b8c964529b4146ee771"
  - id: "release-2-1"
    title: "cocotb 2.1.0 release notes, August 30, 2026"
    url: "https://docs.cocotb.org/en/v2.1.0/release_notes.html"
  - id: "task-manager"
    title: "Released TaskManager concurrency, cancellation and error propagation"
    url: "https://github.com/cocotb/cocotb/blob/e85fae957d5c93894740b164ea9cc6567015b954/src/cocotb/_task_manager.py"
  - id: "pytest-plugin"
    title: "Released pytest plugin collection, fixtures and simulator-runner integration"
    url: "https://github.com/cocotb/cocotb/blob/e85fae957d5c93894740b164ea9cc6567015b954/src/cocotb_tools/_pytest/plugin.py"
  - id: "pytest-guide"
    title: "Versioned pytest plugin setup and experimental API boundary"
    url: "https://github.com/cocotb/cocotb/blob/e85fae957d5c93894740b164ea9cc6567015b954/docs/source/pytest_plugin.rst"
  - id: "vpi-handle-ownership"
    title: "October 14 development-branch fix for VPI object-handle leaks"
    url: "https://github.com/cocotb/cocotb/commit/f323470a5c084856840ee632fd202c2ebc34bb33"
  - id: "development-implementation-20261018"
    title: "AI-credited executable implementation"
    url: "https://github.com/cocotb/cocotb/commit/46125f43a9e4d5d887f807d38d2000416ad16975"
  - id: "development-retained-20261018"
    title: "Retained executable code at the reviewed canonical head"
    url: "https://github.com/cocotb/cocotb/blob/ae55ced614b3f4ba89d77da5bd635024546d0737/noxfile.py"
  - id: interface-references
    title: Development-branch VPI interface and modport reference resolution
    url: https://github.com/cocotb/cocotb/commit/29cb070b39acbdc7b7a827324527c02524bb7c33
  - id: "packed-struct-range"
    title: "November 9 VPI packed-struct and union range correctness repair"
    url: "https://github.com/cocotb/cocotb/commit/eb4127b0a03b8754e53c98b64ae3178f1621888f"
  - id: "packed-struct-retained"
    title: "Retained VPI range handling at the reviewed master head"
    url: "https://github.com/cocotb/cocotb/blob/c25699e8209edebf1e2b009698c759c62d6bca92/src/cocotb/share/lib/gpi/vpi/VpiSignal.cpp"
  - id: "license"
    title: "cocotb BSD three-clause license"
    url: "https://github.com/cocotb/cocotb/blob/c25699e8209edebf1e2b009698c759c62d6bca92/LICENSE"
  - id: review-20261119-activity
    title: "VPI interface reference bounds and get_actual API change"
    url: https://github.com/cocotb/cocotb/commit/75c83c237377b9eaf4c817f8d6e0543322822b9b
  - id: axi-extension
    title: "Related AXI and APB bus-functional models"
    url: "https://github.com/alexforencich/cocotbext-axi"
  - id: related-i2c-extension
    title: "Related I2C bus-functional model extension (cocotbext-i2c)"
    url: "https://github.com/alexforencich/cocotbext-i2c"
  - id: related-interface-extension
    title: "Related signal-grouping helper extension (cocotbext-interface)"
    url: "https://github.com/RasmusGOlsen/cocotbext-interface"
  - id: mixed-signal-testbench
    title: "cocotb AMS testbench example and analog-domain interface limitations"
    url: "https://github.com/cocotb/cocotb/blob/master/docs/source/mixed_signal.rst"
  - id: python-afe-model
    title: "Python analog front-end model with PGA, ADC and digital control"
    url: "https://github.com/cocotb/cocotb/blob/master/docs/source/analog_model.rst"
  - id: "company-sponsors"
    title: "cocotb project sponsors"
    url: "https://www.cocotb.org/"
  - id: clang-coverage-aggregation
    title: "Repair Clang coverage aggregation in the nox tool"
    url: https://github.com/cocotb/cocotb/commit/055b54b94b0e33c9ca5851c77fee4a87dd04f974
  - id: test-decorator-migration
    title: "Deprecate legacy test arguments in favor of skipif and xfail"
    url: https://github.com/cocotb/cocotb/commit/3b9d96a2269271a1ae368b2254db1e2571b37cf2
  - id: development-cpp-standard
    title: "Require C++20 for development builds"
    url: https://github.com/cocotb/cocotb/commit/70f63c1bbebc314dc8b5bd5798475d1f4c7bf344
  - id: lock-retry-order
    title: "Preserve task queue position when retrying lock acquisition"
    url: https://github.com/cocotb/cocotb/commit/77f02defbbd8c5bed4b43c6b254ce845fe42852a
  - id: logic-bit-unpickling
    title: "Repair Logic and Bit object unpickling"
    url: https://github.com/cocotb/cocotb/commit/90235855ff4b4a0727b51549973319f880a8bf3f
  - id: verilator-debug-switch
    title: "Add the Verilator runtime debug switch"
    url: https://github.com/cocotb/cocotb/commit/a6038ee0747e1a412fac499855477c2aa7bed724
---

### Scope and limits

Python testbenches drive and observe HDL through a supported external simulator. The 2.1 pytest plugin remains experimental; electrical solving needs an analog-capable external engine, and direct analog-domain access remains limited. Development builds require C++20, with the December decorator migration applying beyond 2.1.0. [Release and plugin boundary](#source-pytest-guide) · [AMS limitations](#source-mixed-signal-testbench) · [Development build requirement](#source-development-cpp-standard) · [Decorator migration](#source-test-decorator-migration).

### Implementation

The AMS example uses a simulator with digital and analog kernels plus HDL helper code to exchange values; VPI/VHPI/FLI limitations prevent cocotb from directly accessing the analog domain. A separate example models an analog front end in Python, passing behavioral PGA/ADC values through queues to a digital controller. Python behavioral modeling is distinct from solving electrical circuit equations. Both workflows support Verification, with electrical simulation delegated to a compatible external engine when needed. [AMS example and interface boundary](#source-mixed-signal-testbench) · [Python AFE model](#source-python-afe-model).

Coroutine scheduling, triggers and simulator bindings drive and observe HDL through an existing simulator. This is conventional Verification; externally AI-authored testbenches do not turn cocotb itself into a model-driven stage. It is neither an HDL execution engine nor DUT-generation software. [Project overview](#source-readme); [bridge implementation](#source-implementation).

### Maintenance evidence

The December development branch deprecates `cocotb.test` arguments `skip`, `expect_fail` and `expect_error` in favor of `skipif` and `xfail`, and raises the native build requirement to C++20. These changes are beyond the reviewed 2.1.0 release. Runtime repairs preserve queue position when retrying `Lock.acquire()` and correct `Logic`/`Bit` unpickling; the Verilator integration also gains a `--debug` runtime switch. [Decorator migration](#source-test-decorator-migration) · [Build requirement](#source-development-cpp-standard) · [Lock ordering](#source-lock-retry-order) · [Unpickling repair](#source-logic-bit-unpickling) · [Debug switch](#source-verilator-debug-switch).

The latest reviewed meaningful commit, December 21 at 15:02:55 UTC, repairs Clang coverage aggregation in executable nox tooling by separating function merges. It is build/test maintenance rather than a new testbench API. [Coverage repair](#source-clang-coverage-aggregation).

The September 30 change propagates cancellation to a waiting bridge thread and re-raises it in the wrapper task, with tests for explicit cancellation and end-of-test cleanup. This is a runtime-correctness checkpoint, distinct from nearby automated dependency/workflow updates. [Reviewed change](#source-activity-refresh).

Version 2.1.0 was published August 30, 2026. Its TaskManager runs child awaitables concurrently, waits for cleanup and propagates grouped errors; failure normally cancels sibling tasks unless continuation is configured. The opt-in pytest plugin provides HDL build/run fixtures, test collection and selection, and regression reporting. Its API is explicitly experimental and expected to change. These released operations support conventional Verification. [Release notes](#source-release-2-1) · [TaskManager implementation](#source-task-manager) · [Plugin implementation](#source-pytest-plugin) · [Setup and limits](#source-pytest-guide)

The reviewed development delta separates bootstrap/GPI initialization and changes implementation-library naming and removed configuration APIs, alongside signedness and LogicArrayObject maintenance. Adoption needs version-specific build/API compatibility review. [Reviewed implementation integration](#source-review-20261011-1)

The October 14 VPI fix adds destructors that release owned array, object and signal handles, while preserving borrowed handles for multidimensional-array pseudo-handles and generate pseudo-regions. This targets leaks during repeated object lookup; it is development-branch implementation evidence, not a claim that the fix shipped in 2.1.0 or a measured memory/performance result. The simulator interaction remains conventional Verification. [Ownership fix](#source-vpi-handle-ownership)

The October 19 development-branch change resolves SystemVerilog interface and modport references through VPI handles. The change includes Verilator and Xcelium coverage; Verilator versions below 5.053 retain an expected-failure caveat. This is unreleased development work, not a 2.1.0 feature, and preserves cocotb's conventional Verification classification. [Interface-reference change](#source-interface-references)

The November 15 review reconfirmed v2.1.0 as the latest release and inspected the November 9 VPI repair. Packed structs/unions no longer use direct left/right range queries that can return invalid bounds in Questa; packed arrays of those types still obtain dimensions through vpiRange for VCS compatibility. The implementation remains at the pinned master head. This is a development-branch correctness checkpoint beyond v2.1.0; simulator results in the commit are maintainer-reported and were not independently reproduced. Later README, dependency and CI changes affect raw activity without automatically advancing this checkpoint. [Repair and reported checks](#source-packed-struct-range) · [Retained implementation](#source-packed-struct-retained) · [Released version](#source-release-2-1)

The repository license is BSD-3-Clause. External simulators retain their own installation, compatibility and licensing requirements. [License](#source-license)

The November 19 development-branch fix distinguishes an interface-array reference's index range from that of the concrete object to avoid selecting the wrong element when port ranges differ. It also replaces `get_concrete_path()` with `get_actual()`, which returns the concrete object. This is not attributed to the existing 2.1.0 release. [Implementation and regression](#source-review-20261119-activity).

cocotb provides the coroutine test interface; cocotbext-axi separately implements bus-functional stimulus and models. [AXI/APB extension](#source-axi-extension).

### Development provenance

A Claude-credited correction changes the executable nox release backport tool to find consumed newsfragments from the release branch fork point. The correction remains in current code. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).

### Selection boundary

The [project sponsor statements](#source-company-sponsors) name Cadence, Siemens EDA and Synopsys as providers of simulator licenses for project testing.

Small companion extensions such as [cocotbext-i2c](#source-related-i2c-extension) (single-protocol I2C BFM) and [cocotbext-interface](#source-related-interface-extension) (Python handle-grouping wrapper) are referenced here rather than listed separately; their separate capabilities, provenance and repository activity are not attributed to cocotb.
