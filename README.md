[![InteractiveAdvertisingBureau](https://circleci.com/gh/InteractiveAdvertisingBureau/iabtcf-es.svg?style=shield)](https://circleci.com/gh/InteractiveAdvertisingBureau/iabtcf-es)

# @iabtechlabtcf

Official JavaScript / TypeScript compliant tool suite for implementing the Transparency and Consent Framework (TCF) v2.3.  The essential toolkit for CMPs.

This is a mono repo containing 5 modules:

[Core](./modules/core#iabtechlabtcfcore) - For encoding/decoding TC strings and tools for handling the Global Vendor List (GVL).

[CmpApi](./modules/cmpapi#iabtechlabtcfcmpapi) - CMP in-page API (`__tcfapi()`) tool that works with the core library.

[cli](./modules/cli#iabtechlabtcfcli) - Tool to decode a TC string on the command line interface (cli).

[Testing](./modules/testing#iabtechlabtcftesting) - Tools for testing the core library including random TCModel and GVL generators.

[Stub](./modules/stub#iabtechlabtcfstub) - Code for the on-page `__tcfapi()` CMP stub.

## npm package scope and migration

The packages in this repository use the **`@iabtechlabtcf`** npm scope. Older releases used **`@iabtcf`**. The rename was made in this repository in [commit 5706cc3](https://github.com/InteractiveAdvertisingBureau/iabtcf-es/commit/5706cc3a260dbb0fcf0b86998196ae9bd29d292d); the two names are separate npm packages, not aliases.

| Earlier package name | Current package name |
| --- | --- |
| `@iabtcf/core` | [`@iabtechlabtcf/core`](https://www.npmjs.com/package/@iabtechlabtcf/core) |
| `@iabtcf/cmpapi` | [`@iabtechlabtcf/cmpapi`](https://www.npmjs.com/package/@iabtechlabtcf/cmpapi) |
| `@iabtcf/stub` | [`@iabtechlabtcf/stub`](https://www.npmjs.com/package/@iabtechlabtcf/stub) |
| `@iabtcf/testing` | [`@iabtechlabtcf/testing`](https://www.npmjs.com/package/@iabtechlabtcf/testing) |
| `@iabtcf/cli` | [`@iabtechlabtcf/cli`](https://www.npmjs.com/package/@iabtechlabtcf/cli) |

For example, an application using the core and CMP API packages can replace its direct dependencies with:

```sh
npm uninstall @iabtcf/core @iabtcf/cmpapi
npm install @iabtechlabtcf/core @iabtechlabtcf/cmpapi
```

Update imports and `require()` calls as well:

```typescript
import {TCString} from '@iabtechlabtcf/core';
import {CmpApi} from '@iabtechlabtcf/cmpapi';
```

Apply the same scope change to any other modules you use. Update your lockfile with your package manager, review dependency and peer-dependency versions, and run your integration tests. Updating a version constraint on an `@iabtcf` dependency alone does not change its package scope. A scope change can also involve a version upgrade; review the module documentation for the version you choose.

## Contributing

Here you can find the [contributing guide](CONTRIBUTING.md) to help maintain and update the library.

**Disclaimer**

THE STANDARDS, THE SPECIFICATIONS, THE MEASUREMENT GUIDELINES, AND ANY OTHER MATERIALS OR SERVICES PROVIDED TO OR USED BY YOU HEREUNDER (THE "PRODUCTS AND SERVICES") ARE PROVIDED "AS IS" AND "AS AVAILABLE," AND IAB TECHNOLOGY LABORATORY, INC. ("TECH LAB") MAKES NO WARRANTY WITH RESPECT TO THE SAME AND HEREBY DISCLAIMS ANY AND ALL EXPRESS, IMPLIED, OR STATUTORY WARRANTIES, INCLUDING, WITHOUT LIMITATION, ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AVAILABILITY, ERROR-FREE OR UNINTERRUPTED OPERATION, AND ANY WARRANTIES ARISING FROM A COURSE OF DEALING, COURSE OF PERFORMANCE, OR USAGE OF TRADE. TO THE EXTENT THAT TECH LAB MAY NOT AS A MATTER OF APPLICABLE LAW DISCLAIM ANY IMPLIED WARRANTY, THE SCOPE AND DURATION OF SUCH WARRANTY WILL BE THE MINIMUM PERMITTED UNDER SUCH LAW. THE PRODUCTS AND SERVICES DO NOT CONSTITUTE BUSINESS OR LEGAL ADVICE. TECH LAB DOES NOT WARRANT THAT THE PRODUCTS AND SERVICES PROVIDED TO OR USED BY YOU HEREUNDER SHALL CAUSE YOU AND/OR YOUR PRODUCTS OR SERVICES TO BE IN COMPLIANCE WITH ANY APPLICABLE LAWS, REGULATIONS, OR SELF-REGULATORY FRAMEWORKS, AND YOU ARE SOLELY RESPONSIBLE FOR COMPLIANCE WITH THE SAME, INCLUDING, BUT NOT LIMITED TO, DATA PROTECTION LAWS, SUCH AS THE PERSONAL INFORMATION PROTECTION AND ELECTRONIC DOCUMENTS ACT (CANADA), THE DATA PROTECTION DIRECTIVE (EU), THE E-PRIVACY DIRECTIVE (EU), THE GENERAL DATA PROTECTION REGULATION (EU), AND THE E-PRIVACY REGULATION (EU) AS AND WHEN THEY BECOME EFFECTIVE
