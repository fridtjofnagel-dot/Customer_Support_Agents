import { Client, isFullPage, type PageObjectResponse } from '@notionhq/client';
import { z } from 'zod';

// AI-CODE! 

export const notion = new Client({ auth: process.env.NOTION_TOKEN });

export const DinoSchema = z.object({
  name: z.string(),
  color: z.string(),
  sizeM: z.number().nullable(),
  weightKg: z.number().nullable(),
  topSpeedKmh: z.number().nullable(),
  bites: z.string().nullable(),
  price: z.number().nullable(),
  inStock: z.string().nullable(),
  deliveryTime: z.string(),
  orderedBy: z.string()
});
export type Dino = z.infer<typeof DinoSchema>;

// Small readers for each Notion column type
type Props = PageObjectResponse['properties'];
const text = (p: Props, key: string) => {
  const prop = p[key];
  if (prop?.type === 'title') return prop.title.map((t) => t.plain_text).join('');
  if (prop?.type === 'rich_text') return prop.rich_text.map((t) => t.plain_text).join('');
  return '';
};
const num = (p: Props, key: string) => (p[key]?.type === 'number' ? p[key].number : null);
const select = (p: Props, key: string) => (p[key]?.type === 'select' ? p[key].select?.name ?? null : null);

export const getDinos = async (): Promise<Dino[]> => {
  const response = await notion.dataSources.query({
    data_source_id: process.env.NOTION_DATA_SOURCE_ID!
  });

  return response.results.filter(isFullPage).map((page) => {
    const p = page.properties;
    return DinoSchema.parse({
      name: text(p, 'Dinosaur'),
      color: text(p, 'Color'),
      sizeM: num(p, 'Size (m)'),
      weightKg: num(p, 'Weight (kg)'),
      topSpeedKmh: num(p, 'Top Speed (km/h)'),
      bites: select(p, 'Bites?'),
      price: num(p, 'Price'),
      inStock: select(p, 'In Stock'),
      deliveryTime: text(p, 'Delivery Time'),
      orderedBy: text(p, 'Ordered By')
    });
  });
};