import slugify from "slugify"

export const makeSlug = (slug: string) => {
    return slugify(slug, {
        replacement: '-',
        lower: true,
        strict: false,
        trim: true
    })
}