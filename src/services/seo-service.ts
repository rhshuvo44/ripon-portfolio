import { BaseService } from "./base";

class SEOService extends BaseService {
  constructor() {
    super("sEOSetting");
  }

  async findByPage(page: string) {
    return this.model.findFirst({ where: { page } });
  }
}

export const seoService = new SEOService();
