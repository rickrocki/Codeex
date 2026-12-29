.class public final synthetic Lcom/swmansion/enriched/markdown/spans/a;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:I

.field public final synthetic X:I

.field public final synthetic Y:Landroid/graphics/Path;

.field public final synthetic Z:Landroid/graphics/drawable/Drawable;

.field public final synthetic a0:Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;


# direct methods
.method public synthetic constructor <init>(IILandroid/graphics/Path;Landroid/graphics/drawable/Drawable;Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/a;->W:I

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/a;->X:I

    .line 7
    .line 8
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/a;->Y:Landroid/graphics/Path;

    .line 9
    .line 10
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/spans/a;->Z:Landroid/graphics/drawable/Drawable;

    .line 11
    .line 12
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/spans/a;->a0:Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/a;->Z:Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/a;->a0:Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/a;->W:I

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/spans/a;->X:I

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/a;->Y:Landroid/graphics/Path;

    .line 10
    .line 11
    invoke-static {v2, v3, p0, v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;->a(IILandroid/graphics/Path;Landroid/graphics/drawable/Drawable;Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method
