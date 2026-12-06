# n8n-nodes-orkosi

An [n8n](https://n8n.io) community node for [Orkosi](https://orkosi.com), the platform that plans, builds, tests, deploys and hosts a product from plain-language tasks. With it a workflow can create products and tasks, follow them, write and publish social posts, and run the free tools, through the Orkosi public API.

The package is plain JavaScript in n8n's declarative style: the files in this repository are the files n8n loads, and nothing is built.

## Install

The package is not on npm yet, so the **Community Nodes** screen of n8n cannot find it by name. Install it from this repository on a self-hosted n8n.

As a custom extension:

```bash
git clone https://github.com/Orkosi/n8n-nodes-orkosi.git /opt/n8n-custom/n8n-nodes-orkosi
```

Start n8n with `N8N_CUSTOM_EXTENSIONS=/opt/n8n-custom`. With the Docker image:

```bash
docker run -it --rm -p 5678:5678 \
  -e N8N_CUSTOM_EXTENSIONS=/custom \
  -v /opt/n8n-custom/n8n-nodes-orkosi:/custom/n8n-nodes-orkosi:ro \
  -v n8n_data:/home/node/.n8n \
  n8nio/n8n
```

Or as an npm package in the `nodes` folder of the n8n data directory (inside the container when n8n runs in Docker):

```bash
mkdir -p ~/.n8n/nodes && cd ~/.n8n/nodes
npm install github:Orkosi/n8n-nodes-orkosi
```

The package has no dependency, so this installs one folder and builds nothing.

Restart n8n, then search for **Orkosi** in the node panel.

## Credentials

Create a credential of the type **Orkosi API**:

- **API Key**: a key that starts with `ak_`, created in the Orkosi app under **Integrations, API**. You need an Orkosi account; create one at [orkosi.com](https://orkosi.com).
- **Base URL**: leave `https://orkosi.com/api/v1/public`.

The key is sent as `Authorization: Bearer <key>` on every request. **Test** in n8n calls `GET /me`: a valid key answers, a wrong one is refused.

A key carries scopes. An operation the key is not allowed answers 403; create a key with the scope the operation needs (for example `tasks:write` to create a task, `social:write` to create or publish a post).

## Operations

| Resource    | Operation | What it does                                                          | API call                          |
| ----------- | --------- | --------------------------------------------------------------------- | --------------------------------- |
| Account     | Get       | The workspace, its plan, the scopes of the key and the credit balance | `GET /me`                         |
| Product     | Get Many  | The products of the workspace, with a status filter                   | `GET /products`                   |
| Product     | Get       | One product by its ID                                                 | `GET /products/{id}`              |
| Product     | Create    | Create a product                                                      | `POST /products`                  |
| Task        | Get Many  | The tasks, filtered by status, priority, product or assignee          | `GET /tasks`                      |
| Task        | Get       | One task by its number, with its status                               | `GET /tasks/{id}`                 |
| Task        | Create    | Create a task on a product                                            | `POST /tasks`                     |
| Task        | Cancel    | Cancel a task that has not finished                                   | `DELETE /tasks/{id}`              |
| Social Post | Get Many  | The posts, newest first, filtered by status, product or dates         | `GET /social/posts`               |
| Social Post | Create    | Create a post: a draft, a scheduled post, or one published now        | `POST /social/posts`              |
| Social Post | Publish   | Publish a post now                                                    | `POST /social/posts/{id}/publish` |
| Free Tool   | Get Many  | The free tools of orkosi.com/tools, each with its slug and its input  | `GET /tools`                      |
| Free Tool   | Run       | Run one free tool with its input, given as JSON                       | `POST /tools/{slug}/run`          |

Every "Get Many" has **Return All** and **Limit**; for products, tasks and posts, Return All pages through the list 100 at a time. Each operation puts out the record or records themselves, without the `data` envelope of the API.

What spends or publishes:

- **Task, Create** is real work: a task spends credits when it runs.
- **Social Post, Create** makes a draft unless you add **Scheduled At**, **Add to Queue** or **Publish Now**. **Publish Now** and **Social Post, Publish** make the post public and spend credits for each network.
- **Product, Create** creates a product that starts free. A product that would start on a paid plan is added in the Orkosi app, where its price is agreed, and the API refuses it.
- The free tools use no credits.

This node covers a first set of operations. The rest of the public API (deployments, logs, domains, ads, e-mail and more) is described at https://orkosi.com/docs/public-api.

## How it was tested

In the official `n8nio/n8n` Docker image, n8n version 3.4.4, both ways of installing: this directory mounted as a custom extension, and the package made by `npm pack` installed in `~/.n8n/nodes`. Each time:

- n8n loaded the node, its tool variant and the credential type without an error.
- Every operation in the table was executed by n8n against a stand-in for the API, which recorded the method, the path, the query, the body and the `Authorization` header of each request.
- **Free Tool, Get Many** was executed against the live API at orkosi.com.
- A wrong key ended the execution with n8n's authorization error.

With the custom extension, the credential test accepted a good key and refused a wrong one.

Not part of that test: the operations that need an account, against the live API; the `npm install github:...` command itself, which needs this public repository to exist; and a run of the tool variant ("Orkosi Tool") inside an n8n AI agent.

## Links

- Assistants, libraries and packages for Orkosi: https://orkosi.com/build-with
- Using Orkosi from an AI assistant: https://orkosi.com/docs/ai-agents
- The public API: https://orkosi.com/docs/public-api
- Support: https://orkosi.com/support

## License

MIT. See [LICENSE](LICENSE).
