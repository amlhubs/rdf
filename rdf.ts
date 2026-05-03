// ═══════════════════════════════════════════════════════════════════════════
// @amlhubs/rdf — RDF 1.1 Concepts (W3C Recommendation, 2014-02-25)
//
// Source specification:
//   RDF 1.1 Concepts and Abstract Syntax
//   W3C Recommendation 25 February 2014
//   https://www.w3.org/TR/rdf11-concepts/
//
// Companion W3C Recommendations consumed by this metamodel surface:
//   - RDF 1.1 Semantics (https://www.w3.org/TR/rdf11-mt/)
//   - RDF 1.1 N-Triples (https://www.w3.org/TR/n-triples/)
//   - RDF 1.1 N-Quads   (https://www.w3.org/TR/n-quads/)
//   - RDF 1.1 Turtle    (https://www.w3.org/TR/turtle/)
//   - RDF 1.1 TriG      (https://www.w3.org/TR/trig/)
//   - RDF 1.1 XML Syntax (https://www.w3.org/TR/rdf-syntax-grammar/)
//   - JSON-LD 1.1       (https://www.w3.org/TR/json-ld11/)
//   - RDF 1.1 Primer    (https://www.w3.org/TR/rdf11-primer/)
//   - RDF 1.1 Datasets  (https://www.w3.org/TR/rdf11-datasets/)
//
// Scope: Pure RDF 1.1 abstract-syntax metaclasses. RDF is the foundation of
// the Semantic Web — a directed-graph data model whose vertices are IRIs,
// literals, or blank nodes, and whose edges are subject-predicate-object
// triples. Every downstream Semantic Web language (RDFS, OWL, SKOS,
// SHACL, SPARQL) is defined as an extension of, or constraint over, this
// abstract syntax.
//
// Metaclasses surfaced by this package (RDF 1.1 Concepts §1, §3, §4, §5):
//   - RDFTerm           — abstract supertype of every node usable in a triple
//                         (§1.7 RDF terms)
//   - IRI               — Internationalized Resource Identifier; globally
//                         scoped name (§3.2 IRIs)
//   - Literal           — abstract supertype of all literal values (§3.3
//                         Literals); supertype of PlainLiteral and
//                         LanguageTaggedString
//   - PlainLiteral      — literal with a lexical form and a datatype IRI
//                         drawn from the literal's value space (§3.3.1)
//   - LanguageTaggedString — literal whose datatype is rdf:langString and
//                         which carries a BCP-47 language tag (§3.3.2)
//   - Datatype          — pair of a lexical space and a value space, with
//                         a lexical-to-value mapping (§5 RDF Datatypes)
//   - BlankNode         — locally scoped existential reference; identifier
//                         is opaque to the graph's environment (§3.4)
//   - RDFTriple         — ordered (subject, predicate, object) statement
//                         (§3.1 Triples)
//   - RDFGraph          — finite set of RDF triples (§3 RDF Graph)
//   - NamedGraph        — pair of an IRI (graph name) with an RDF graph
//                         (§4 RDF Datasets)
//   - RDFDataset        — collection of RDF graphs comprising exactly one
//                         default graph and zero or more named graphs
//                         (§4 RDF Datasets)
//
// Architectural ordering:
//   RDF (this package) → RDFS → OWL / SKOS / SHACL → SPARQL
// This file is PURE RDF 1.1 abstract syntax. It imports NOTHING.
//
// Status: scaffold. This file intentionally contains no interface, class,
// or type declarations — only this banner. Concrete metaclass declarations
// are deferred to a subsequent implementation pass.
// ═══════════════════════════════════════════════════════════════════════════
