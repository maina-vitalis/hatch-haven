import { defineRelations } from "drizzle-orm";

import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  // Auth
  user: {
    sessions: r.many.session({
      from: r.user.id,
      to: r.session.userId,
    }),
    accounts: r.many.account({
      from: r.user.id,
      to: r.account.userId,
    }),
  },

  session: {
    user: r.one.user({
      from: r.session.userId,
      to: r.user.id,
    }),
  },

  account: {
    user: r.one.user({
      from: r.account.userId,
      to: r.user.id,
    }),
  },

  //catalog
  products: {
    birdDetails: r.one.birdDetails({
      from: r.products.id,
      to: r.birdDetails.productId,
    }),

    hatchingEggBatch: r.one.hatchingEggBatches({
      from: r.products.id,
      to: r.hatchingEggBatches.productId,
    }),
  },
}));
