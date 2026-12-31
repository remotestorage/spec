# remoteStorage Spec

This repository is where we manage and keep track of updates to the
remoteStorage protocol specification, currently published as Internet-Draft
(I-D):

    https://datatracker.ietf.org/doc/draft-dejong-remotestorage/

A simple introduction and summary of how the protocol works can be found on
[remotestorage.io](https://remotestorage.io/protocol).

## Contributing

If you would like to suggest a change in the remoteStorage spec, you can open
an issue or pull request on https://github.com/remotestorage/spec and discuss
your proposal with the spec authors.

General questions, inquiries, feedback, and discussions are also welcome
[on the community forums](https://community.remotestorage.io/c/spec/7).

## Build

The source is `source.xml`, in the [RFCXML v3](https://authors.ietf.org/rfcxml-vocabulary)
format. Building requires Node.js and the IETF's
[xml2rfc](https://pypi.org/project/xml2rfc/) tool:

    pipx install xml2rfc

To build a new version, first edit the version number in `build.js`, then run
it with the date of submission, or without a date to use today's:

    node build.js YYYY-MM-DD

This writes two files to `release/`: the `.xml` file to
[submit](https://datatracker.ietf.org/submit/), and the `.txt` file that
xml2rfc makes from it.
