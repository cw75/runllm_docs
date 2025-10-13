---
sidebar_position: 1
---

# Web Widget

RunLLM offers a chat widget that you can deploy out of the box on any website or documentation site. There are two modes of deployment: 
1. If you can add custom HTML or Javascript to your site, please follow the instructions for deploying with [custom JS or HTML](#custom-js-or-html).
2. If you're using a specific documentation framework ([Docusaurus](#docusaurus), [MkDocs](#mkdocs), [GitBook](#gitbook), or [Sphinx](#sphinx)), please follow the relevant instructions for each of those frameworks.

To install the RunLLM widget:
1. Follow the instructions below to add the widget to your website based on the framework you're using. You will need your assistant ID (which is in your assistant URL: `app.runllm.com/assistant/<ID>`), and you can [configure the widget](#configuration) with a variety of parameters. 
2. Go to the config tab on the RunLLM dashboard, and click "Add deployment" &mdash; you will be asked to enter your website URL, which enables the widget to communicate with the RunLLM API. 

## Deployment Options

### Custom JS or HTML

If you have the option to add custom Javascript, we recommend using a Javascript event listener for readability. You can use the following template: 

```javascript
document.addEventListener("DOMContentLoaded", function () {
  var script = document.createElement("script");
  script.type = "module";
  script.id = "runllm-widget-script"

  script.src = "https://widget.runllm.com";

  script.setAttribute("version", "stable");
  script.setAttribute("crossorigin", "true");
  script.setAttribute("runllm-keyboard-shortcut", "Mod+j");
  script.setAttribute("runllm-name", "<ASSISTANT_NAME>");
  script.setAttribute("runllm-position", "BOTTOM_RIGHT | BOTTOM_LEFT | TOP_LEFT | TOP_RIGHT");
  script.setAttribute("runllm-assistant-id", "<ASSISTANT_ID>");

  script.async = true;
  document.head.appendChild(script);
});
```

Alternately, you can also add a custom HTML `script` tag to configure the widget:

```html
<script
  type="module"
  id="runllm-widget-script"
  src="https://widget.runllm.com"
  crossorigin="true"
  version="stable"
  runllm-keyboard-shortcut="Mod+j"
  runllm-name="<ASSISTANT_NAME>"
  runllm-position="BOTTOM_RIGHT | BOTTOM_LEFT | TOP_LEFT | TOP_RIGHT"
  runllm-assistant-id="<ASSISTANT_ID>"
  async
></script>
```

### Docusaurus

To add RunLLM to Docusarus, add the following snippet to your `docusaurus.config.js`:

```javascript
 scripts: [
    {
      id: "runllm-widget-script",
      type: "module",
      src: "https://widget.runllm.com",
      crossorigin: "true",
      "runllm-name": "<ASSISTANT_NAME>",
      "runllm-assistant-id": "<ASSISTANT_ID>",
      "runllm-position": "BOTTOM_RIGHT | BOTTOM_LEFT | TOP_RIGHT | TOP_LEFT",
      "runllm-keyboard-shortcut": "Mod+j",
      "runllm-preset": "docusaurus",
      async: true,
    },
  ],
```

### MkDocs

To add RunLLM to MkDocs: 

1. Copy the Javascript snippet under [custom JS](#custom-js-or-html) into a file called `runllm-widget.js` under `docs/js`. 
2. Open your `mkdocs.yml` config.
3. Under the `extra_javascript` section, add the following snippet: 
    ```yaml
    extra_javascript:
        - "js/runllm-widget.js"
    ```

### GitBook

To add RunLLM to your GitBook site:

1. Go to the [RunLLM GitBook app](https://app.gitbook.com/o/cE7zqCnTitq4si4GHUrM/integrations/runllm) and install it on your site. 
2. Use the GitBook configuration form to enter your assistant name & ID and any other configuration parameters.

:::info[GitBook's caching can interfere with new changes]

We've found that GitBook's caching occasionally causes the RunLLM integration not to shoow up on first installation. The more reliable way to make GitBook's cache refresh is by changing some content on the site itself.

:::

### Sphinx

To add RunLLM to Sphinx: 

1. Copy the Javascript snippet under [custom JS](#custom-js-or-html) into a file called `runllm-widget.js` under `docs/js`. 
2. Navigate to the `source/conf.py` config.
3. Check if a varaible called `html_js_files` already exists. If it does, append `"custom.js"` to the list. If no such variable exists, add it under your `html_theme` variable: 
    ```python
    html_theme = "sphinx_book_theme"
    html_js_files = ["custom.js"]
    ```

:::tip[Need a custom framework?]

If you're using a documentation framework that's not listed here that doesn't support custom JS or HTML, please [reach out](mailto:vikram@runllm.com)! We'd be happy to help out.

:::

## Configuration

You can customize many aspects of the appearance and behavior of the RunLLM Widget using the following parameters.

**Required Parameters**

- `id`: This must be `runllm-widget-script` for our script to locate itself in the page.
- `type`: This must be `module` for our script to be loaded as a module.
- `crossorigin`: This must be `true` for the widget to work properly on certain frameworks (e.g. Sphinx).
- `src`: This must be `https://widget.runllm.com` for our script to be loaded from our CDN.
- `runllm-assistant-id`: ID of assistant to use. This value is provided by RunLLM. If you are unsure which value to use here, please contact us.
- `runllm-position`: Specifies where on the page to position the widget. Possible values for this parameter are: `TOP_LEFT`, `TOP_RIGHT`, `BOTTOM_LEFT`, `BOTTOM_RIGHT`

**Optional Parameters**

- Positioning:
    - `runllm-position-x`: The X-positioning of the widget placement to override the default value. The anchor is decided by `runllm-position` parameter. For example, in `BOTTOM_RIGHT` mode, the positioning is calculated with respect to the lower-right corner. This parameter accepts any valid CSS value, for example `px`, percentage, `vw` for you to specify a fixed position, or a relative positioning based on the viewport.
    - `runllm-position-y`: Similar to X-positioning to override the default positioning of the widget.
- `runllm-name`: Sets the name of the assistant. i.e., Chat with "RunLLM Assistant"
- `runllm-keyboard-shortcut`: Sets the keyboard shortcut for activating the widget. Default: None
- `runllm-preset`: Configures the widget to use preset styling configuration. Currently supported presets are `mkdocs` and `docusaurus`. Please use the one corresponding to your documentation site.
- `runllm-theme-color`: A hex color code for your brand color; the widget will automatically use this as the main color.
- `runllm-brand-logo`: A URL pointing to your product logo. 
- `runllm-support-email`: If specified, RunLLM will gives users the option to continue a conversation with your support team by starting an email thread. The current conversation's context will be included.
- `runllm-disable-ask-a-person`: If set to "true", hides the 'Ask a person' button in the message actions.
- `runllm-ask-a-person-button-text`: When set, replaces the 'Ask a person' text in the message actions with your own customized value.
- `runllm-floating-button-text`: When set, replaces the 'Ask AI' text in the floating button with your own customized value.
- `runllm-join-community-text`: When set, replaces the 'Join our Community' text in the modal button with your own customized value.
- `runllm-community-url`: URL used for users to join your community. If a URL is provided, a banner will be shown allowing users to click and join your community. If no URL is provided, there will be no banner shown.
- `runllm-community-type`: The platform on which you community is hosted &mdash; supported values are `slack`, `discord`, and `discourse`.
- `runllm-per-user-usage-limit`: The number of questions that should be allowed from a particular user on the chat widget.
- `runllm-usage-limit-effective-days`: The time period after which the usage limit resets.
- `runllm-usage-limit-message`: The message to be displayed when the usage limit is exceeded. 
- `runllm-assistant-routing-config`: Advanced routing config to control widget behavior within your site. The config should be a serialized dict of string to integer mapping, where the keys are URL prefixes, and values are assistant IDs. When the page URL matches a prefix in the dictionary, it will be routed to the specified assistant ID. Otherwise, we will fall back to `runllm-assistant-id`. We also support hiding the widget by using `""` for the assistant ID. Please refer to the following two examples:
    - In the first example, we hide the widget for all URLs under `mysite/marketing`
        ```html
        <script
            src="https://widget.runllm.com"
            runllm-assistant-id="1"
            runllm-assistant-rounting-config="{\"https://www.mysite/marketing\": \"\"}"
        />
        ```
    - In the second example, we hide the widget by default. The widget is shown and routed to assistant `1` for pages under `mysite/docs`. It's shown and routed to assistant ID `2` for pages under `mysite/advanced`:
        ```html
        <script
            src="https://widget.runllm.com"
            runllm-assistant-id=""
            runllm-assistant-rounting-config="{\"https://www.mysite/docs\": 1, \"https://www.mysite/advanced\": 2}"
        />
        ```
- `runllm-disclaimer`: A custom disclaimer to be shown to users on the chat widget. You can either use a string or a custom HTML component. For example, `runllm-disclaimer='A disclaimer with <a href="" target="_blank">link</a>'`.
- `runllm-hide-trigger-button`: If set to "true", hides the trigger button on the chat widget. This is useful if you want to use your own component to control the widget's behavior.
- `runllm-algolia-api-key`: API key for your Algolia account.
- `runllm-algolia-application-id`: Application ID for your Algolia account.
- `runllm-algolia-index-name`: Index name for your Algolia account.
- `runllm-algolia-filters`: Filters to be applied to the Algolia search.

## Javascript API

RunLLM offers a Javascript API to control the chat widget's behavior from external components. You can use this API if you want to implement a custom button or trigger &mdash; for example, if you want to have a custom size or appearance for the button, you can implement your own button and trigger the RunLLM widget with the parameters below.

We support the following methods:
- `window.runllm.open()`: Opens the chat widget modal.
- `window.runllm.close()`: Closes the chat widget modal.
- `window.runllm.sendMessage(message: string)`: Opens the chat widget model, and sends a message to the widget on behalf of the user.

## Zendesk Tickets

RunLLM supports creating Zendesk tickets within the chat widget using the ask-a-person button. To enable this feature, you need to configure your Zendesk credentials as a deployment, and specify the ticket and form information as a part of chat widget parameters.

### Configure Zendesk Credentials
You can configure your Zendesk Credentials by registering a new deployment for your agent, at https://app.runllm.com/agent/<agent_id>/deployments/register/zendesk_api. Please note that this needs to be the **Zendesk API** deployment, not **Zendesk**.

### Configure Chat Widget Parameters
Once you configured the zendesk credentials, you can enable ticket creation in chat widget by providing the ticket form config. This is a json object that allows you to specify various ticket creation form fields:
```typescript
export type ZendeskTicketFormConfig = {
  // Your Zendesk Domain
  zendesk_domain: string;
  // Whether to obtain user's email from browser storage
  // `"email": "auto"` will only show ticket creation button for logged-in users.
  email: "auto" | "form";
  // tags
  tags?: ZendeskTicketFormField<string[]>; 
  // priority
  priority?: ZendeskTicketFormField<string>; 
  // Other custom fields
  custom_fields?: ZendeskCustomField<string | string[]>[]; 
};

export type ZendeskTicketFormField<T> = {
  // A list of values that doesn't require user configuration
  fixed?: T;
  // Or, values require user to configure, so that we expose a form field
  custom?: {
    type: "text" | "select";
    // Name and descriptions displayed to user
    name: string;
    description?: string | undefined;
    options?: { label: string; value: string }[] | undefined;
    placeholder?: string | undefined;
    required?: boolean | undefined;
  } | undefined;
};

// For custom fields, we need to additionally include the integer, Zendesk field ID.
export type ZendeskCustomField<T> = ZendeskTicketFormField<T> & {
  custom_field_id: number;
};
```
The following is an example config:
```json
{
    "zendesk_domain": "runllmsupport",
    "email": "auto",
    "tags": {
        "fixed": [
            "support"
        ]
    },
    "custom_fields": [
        {
            "custom_field_id": <id>,
            "custom": {
                "name": "Severity",
                "type": "select",
                "description": "Select the severity of the issue",
                "options": [
                    {
                        "label": "Sev1",
                        "value": "sev1"
                    },
                    {
                        "label": "Sev2",
                        "value": "sev2"
                    },
                    {
                        "label": "Sev3",
                        "value": "sev3"
                    }
                ],
                "required": true
            }
        }
    ]
}
```

### Write User Information to Browser Storage
RunLLM allows you to automatically fetch logged-in user's email as a part of Zendesk ticket creation process. This can be done by setting the browser local storage with key `runllm-user-context` and the following JSON string: `{"user":{"email":<email>}}`.