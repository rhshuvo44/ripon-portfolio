import { BaseService } from "./base";

class SiteSettingService extends BaseService {
  constructor() {
    super("siteSetting");
  }

  async findByKey(key: string) {
    return this.model.findFirst({ where: { key } });
  }

  async getValue(key: string, defaultValue?: unknown) {
    const doc = await this.model.findFirst({ where: { key } });
    return doc ? doc.value : defaultValue ?? null;
  }
}

export const siteSettingService = new SiteSettingService();
