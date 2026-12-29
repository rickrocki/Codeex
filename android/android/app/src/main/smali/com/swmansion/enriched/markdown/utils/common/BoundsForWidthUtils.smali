.class public final Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final applyTo(Landroid/text/StaticLayout$Builder;)V
    .locals 1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v0, 0x23

    if-lt p0, v0, :cond_0

    .line 15
    invoke-static {p1}, Lb7;->l(Landroid/text/StaticLayout$Builder;)V

    :cond_0
    return-void
.end method

.method public final applyTo(Landroid/widget/TextView;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v0, 0x23

    .line 7
    .line 8
    if-lt p0, v0, :cond_0

    .line 9
    .line 10
    invoke-static {p1}, Lb7;->n(Landroid/widget/TextView;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method
