# Full workspace snapshot

This branch mirrors the meaningful contents of the local `Raúl Yslas` workspace:

- `portfolio-v1/`
- `Wordpress Backup/`
- `elya-m3-expressive/`

Machine-generated dependencies and build caches are intentionally omitted. Run `npm install` inside `portfolio-v1` to restore JavaScript dependencies.

Private runtime files are intentionally omitted from this public repository, including `.env` files, `wp-config.php`, logs, and NitroPack cache/config data. Use `wp-config-sample.php` to recreate the WordPress configuration with fresh secrets.

## Reassemble the large WordPress video

GitHub rejects individual files over 100 MB. The original `Header.mp4` is therefore stored losslessly as numbered parts. From the repository root, reconstruct it with:

```bash
cat "Wordpress Backup/raulyslas.com/public_html/wp-content/uploads/2022/04/Header.mp4.part-"* > "Wordpress Backup/raulyslas.com/public_html/wp-content/uploads/2022/04/Header.mp4"
```

