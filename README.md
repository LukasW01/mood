# mood

A RESTful API for mood tracking

![app](data/app.jpeg)

## Getting Started

### Prerequisites

- [Java 25 (GraalVM)](https://www.graalvm.org/downloads/)
- [Gradle](https://gradle.org/install/)
- [Docker](https://docs.docker.com/get-docker/)

### Installation

Build the application:

```bash
gradle build
```

Run the application:

```bash
gradle quarkusDev
```

## Configuration

The server is configured via environment variables. For local development, see an example in `.env.example`.

### Required

| Variable            | Description                                    | Example                                 |
|---------------------|------------------------------------------------|-----------------------------------------|
| `QUARKUS_PROFILE`            | Active configuration profile (`dev`, `prod` or `test`) |  |
| `POSTGRES_JDBC_URL` | Full JDBC URL<sup>1</sup> | `jdbc:postgresql://localhost:5432/mood`|
| `POSTGRES_USER`     | PostgreSQL user                                                                        | `mood`|
| `POSTGRES_PASSWORD` | PostgreSQL password                                                                    | |
| `MAILER_FROM`       | Sender address for outgoing e-mails            | `no-reply@example.com`                  |
| `MAILER_HOST`       | SMTP host                                      | `smtp.example.com`                      |
| `MAILER_USER`       | SMTP username                                  | `no-reply@example.com`                  |
| `MAILER_PASSWORD`         | SMTP password                                  |                                         |

<sup>1</sup> Alternatively, leave `POSTGRES_JDBC_URL` unset and set `POSTGRES_HOST` and `POSTGRES_DB` (plus optionally `POSTGRES_PORT`).
`POSTGRES_JDBC_URL` takes precedence if both are set.

### Optional

| Variable                     | Description                                            | Default                                                                         |
|------------------------------|--------------------------------------------------------|---------------------------------------------------------------------------------|
| `BIND`            | `127.0.0.1` | Address the HTTP server binds to (`0.0.0.0` in the Docker image)                    |
| `PORT`            | `8080`      | Port the HTTP server listens on                                                     |
| `LOG_LEVEL`       | `INFO`      | Root log level     |
| `DB_POOL`         | `10`        | Maximum number of PostgreSQL connections in the pool                                |
| `POSTGRES_HOST`   |             | PostgreSQL host, used when `POSTGRES_JDBC_URL` is not set                           |
| `POSTGRES_PORT`   | `5432`      | PostgreSQL port, used when `POSTGRES_JDBC_URL` is not set                           |
| `POSTGRES_DB`     |             | PostgreSQL database name, used when `POSTGRES_JDBC_URL` is not set                  |
| `MAILER_PORT`                | SMTP port (TLS is always enabled)                      | `465`                                                                           |

Any other Quarkus property can be overridden with its environment variable equivalent.
See the [Quarkus configuration guide](https://quarkus.io/guides/config-reference#environment-variables) for details.

## Qodana

https://qodana.cloud/projects/zqPvd

## License

This program is licensed under the MIT-License. See the "LICENSE" file for more information
