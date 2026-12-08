# STRY0015362 — Maximum assessment run time

## Design review decision

The architect-agreed maximum full assessment run time is **30 minutes** when tested against a representative data set of **1,000,000 incidents**.

| Item | Agreed value |
|---|---|
| System property | `x_enno_pivot.max_run_minutes` |
| Maximum run time | 30 minutes |
| Representative data | 1,000,000 incident records |

The ServiceNow property is defined in `src/fluent/properties/properties.now.ts`, with an integer default of 30 and PIVOT admin write access. Set the same property on the target instance to the agreed value; `0` disables the measurement time limit.

## Runtime behavior and validation

Assessment measurement reads this property to set its deadline. When the deadline is reached, capabilities that have not yet been measured are recorded as Not Measured with reason "Run time limit reached"; a database operation already in progress is not interrupted. The remaining assessment steps still run, and the assessment is finalized as Completed with warnings rather than left Running. An empty property value disables the deadline and is logged as "No time limit set."

The property definition and server-side validation are present in source. Validate the performance target on a non-production instance with a representative 1,000,000-incident data set by running a full assessment and recording its elapsed duration. The local build cannot verify instance property state or execute that data-volume benchmark.
