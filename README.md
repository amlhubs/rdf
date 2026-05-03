# @amlhubs/rdf — RDF 1.1 as a Typed Metamodel

## Identity

| Field | Value |
|---|---|
| Standard | Resource Description Framework (RDF) 1.1 — Concepts and Abstract Syntax |
| W3C Recommendation | [RDF 1.1 Concepts and Abstract Syntax — 25 February 2014](https://www.w3.org/TR/rdf11-concepts/) |
| W3C Specification Index | [w3.org/TR/rdf11-concepts](https://www.w3.org/TR/rdf11-concepts/) |
| Authority | [World Wide Web Consortium (W3C)](https://www.w3.org/) — under the [Semantic Web Activity](https://www.w3.org/2001/sw/) |
| npm Package | `@amlhubs/rdf` |
| npm Version | `0.0.1` |
| Peer Dependencies | None — pure RDF abstract syntax, zero downstream dependencies |
| License | UNLICENSED |

## Abstract

The Resource Description Framework is the foundation of the Semantic Web — the W3C-Recommended data model that defines how every globally identifiable resource on the Web can be described as a directed graph of subject-predicate-object triples. RDF 1.1 Concepts and Abstract Syntax (W3C Rec 2014-02-25) is the authoritative specification of that data model: it defines what an `IRI`, a `Literal`, a `BlankNode`, an `RDFTriple`, an `RDFGraph`, a `NamedGraph`, and an `RDFDataset` actually are before any concrete syntax — Turtle, N-Triples, N-Quads, TriG, RDF/XML, JSON-LD — can serialize them. Every downstream Semantic Web language (RDFS, OWL, SKOS, SHACL) is defined as an extension of, or a constraint over, this abstract syntax, and every triplestore, graph database, and Linked Data publishing platform consumes RDF as its native interchange model. The `@amlhubs/rdf` package repackages the RDF 1.1 abstract-syntax metaclasses as extensible TypeScript interfaces and base classes, so that a TypeScript program may construct, traverse, and validate an RDF graph with the same compile-time guarantees that the W3C specification grants its abstract data model.

## Business Value — Why Extending This Metamodel Pays Off

Adopting RDF through a typed package produces an immediate interoperability dividend across the entire Semantic Web tooling ecosystem. Every major triplestore — [Apache Jena](https://jena.apache.org/), [RDF4J](https://rdf4j.org/), [Virtuoso](https://virtuoso.openlinksw.com/), [Stardog](https://www.stardog.com/), [GraphDB](https://graphdb.ontotext.com/), [AllegroGraph](https://allegrograph.com/), [Blazegraph](https://blazegraph.com/), [Amazon Neptune](https://aws.amazon.com/neptune/) — reads and writes graphs through RDF 1.1 abstract syntax, and every JavaScript and TypeScript ecosystem implementation — [rdflib.js](https://github.com/linkeddata/rdflib.js), [N3.js](https://github.com/rdfjs/N3.js), [jsonld.js](https://github.com/digitalbazaar/jsonld.js), [Comunica](https://comunica.dev/), and the entire [RDF/JS](https://rdf.js.org/) family — converges on the [RDF/JS Data Model Specification](https://rdf.js.org/data-model-spec/) which is itself a profile of RDF 1.1 Concepts. A TypeScript program expressed against the metaclasses `@amlhubs/rdf` exports is, by construction, portable to every one of those tools without a custom converter. Ventures that would otherwise spend quarters writing bespoke graph-serialization code for each integration amortize that engineering cost to zero.

W3C Recommendation status turns internal architectural decisions into ecosystem-recognized artifacts. RDF is cited in [ISO 15926](https://www.iso.org/standard/29557.html) industrial-data-integration standards, in the [data.gov](https://www.data.gov/) and [data.europa.eu](https://data.europa.eu/) public-sector Linked Open Data programs, in the [PROV-O](https://www.w3.org/TR/prov-o/) provenance ontology, in the [DCAT](https://www.w3.org/TR/vocab-dcat-3/) data-catalog vocabulary, and in countless biomedical, geospatial, and library-science vocabularies. Because the interfaces `@amlhubs/rdf` exports project the W3C-Recommended abstract syntax directly, an audit can cite the W3C Recommendation as the executable artifact's specification rather than translating internal jargon into standards language.

The second business lever is agentic runtime leverage. Ageni's Probabilistic Reduction Engine consumes RDF as the deterministic substrate over which large-language-model reasoning operates. When an agent writes source code against `IRDFTriple`, `IIRI`, and `ILiteral`, the TypeScript compiler evaluates whether the proposed structure is a well-formed RDF graph at the same moment the compiler evaluates whether the code itself is well-formed — the two correctness checks collapse into one `tsc` pass. Structural hallucinations that would otherwise slip past a natural-language review (placing a literal in the subject position, forgetting that a blank node is locally scoped, mixing language tags into datatypes other than `rdf:langString`) are caught at compile time, and every surviving interface reference traces to a §-section of the RDF 1.1 Concepts specification through the JSDoc header. The agent's reasoning surface is reduced from the open set of possible English sentences about RDF to the closed set of typed RDF metaclass compositions.

The third lever is compounding reuse via the Semantic Web stack. RDF is the atomic data model of every Semantic Web specification: the [`@amlhubs/rdfs`](../rdfs/README.md) package extends RDF with class and property hierarchies, the [`@amlhubs/owl`](../owl/README.md) package extends RDFS with description-logic axioms, the [`@amlhubs/skos`](../skos/README.md) package builds knowledge-organization vocabularies on top of RDF, and every Linked Data ageni venture — concept catalogs, controlled vocabularies, provenance ledgers, integration adapters between heterogeneous metamodels — consumes these same metaclasses through their transitively-dependent packages. The engineering investment that produced `@amlhubs/rdf` is not charged to any single venture; it is amortized over every venture that ever publishes Linked Data, ingests a third-party ontology, or interoperates with a triplestore.

## Scope — What the Package Surfaces

The package surfaces the RDF 1.1 abstract-syntax metaclasses defined in the W3C Recommendation. The complete enumeration lives in [`rdf.ts`](./rdf.ts) as a banner-only scaffold; the table below summarizes the metaclasses and cites the authoritative section.

| Metaclass | §Section | Role |
|---|---|---|
| `IRDFTerm` | §1.7 — RDF terms | Abstract supertype of every node usable in a triple |
| `IIRI` | §3.2 — IRIs | Internationalized Resource Identifier; globally scoped name |
| `ILiteral` | §3.3 — Literals | Abstract supertype of all literal values |
| `IPlainLiteral` | §3.3.1 — Plain Literals | Literal with a lexical form and a datatype IRI |
| `ILanguageTaggedString` | §3.3.2 — Language-tagged strings | Literal whose datatype is `rdf:langString` plus a BCP-47 language tag |
| `IDatatype` | §5 — RDF Datatypes | Pair of a lexical space and a value space |
| `IBlankNode` | §3.4 — Blank Nodes | Locally scoped existential reference |
| `IRDFTriple` | §3.1 — Triples | Ordered (subject, predicate, object) statement |
| `IRDFGraph` | §3 — RDF Graph | Finite set of RDF triples |
| `INamedGraph` | §4 — RDF Datasets | Pair of an IRI (graph name) with an RDF graph |
| `IRDFDataset` | §4 — RDF Datasets | Collection comprising one default graph and zero or more named graphs |

Every interface will be accompanied by an extensible base class with the same name minus the `I` prefix (e.g., `IRI`, `Literal`, `RDFTriple`) once the implementation pass replaces the current banner-only scaffold.

## Provenance & Formal References

- [RDF 1.1 Concepts and Abstract Syntax — W3C Recommendation 25 February 2014](https://www.w3.org/TR/rdf11-concepts/)
- [RDF 1.1 Semantics](https://www.w3.org/TR/rdf11-mt/)
- [RDF 1.1 N-Triples](https://www.w3.org/TR/n-triples/)
- [RDF 1.1 N-Quads](https://www.w3.org/TR/n-quads/)
- [RDF 1.1 Turtle](https://www.w3.org/TR/turtle/)
- [RDF 1.1 TriG](https://www.w3.org/TR/trig/)
- [RDF 1.1 XML Syntax](https://www.w3.org/TR/rdf-syntax-grammar/)
- [JSON-LD 1.1](https://www.w3.org/TR/json-ld11/)
- [RDF 1.1 Primer](https://www.w3.org/TR/rdf11-primer/)
- [RDF 1.1: On Semantics of RDF Datasets](https://www.w3.org/TR/rdf11-datasets/)
- [W3C Semantic Web Activity](https://www.w3.org/2001/sw/)
- [RDF/JS Data Model Specification](https://rdf.js.org/data-model-spec/)

## License

UNLICENSED — restricted npm access under the `@amlhubs` scope at [npm.pkg.github.com](https://npm.pkg.github.com).
