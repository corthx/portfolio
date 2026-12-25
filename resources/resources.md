# Resources

## Color profile

The website uses [this Coolors palette](https://coolors.co/0f1226-e061b4-526cdd-97ddb8).

## Social preview

`og-image.html` is the source of `public/og-image.png`. Regenerate it from the project folder:

```sh
firefox --headless --no-remote --profile "$(mktemp -d)" \
  --window-size 1200,630 --screenshot "$PWD/public/og-image.png" "file://$PWD/resources/og-image.html"
```
