.class public final Lcom/swmansion/enriched/markdown/utils/common/FeatureFlags;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/FeatureFlags;

.field public static final IS_CODE_HIGHLIGHT_ENABLED:Z = true

.field public static final IS_MATH_ENABLED:Z = true

.field public static final IS_VIDEO_ENABLED:Z = false


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/FeatureFlags;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/common/FeatureFlags;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/FeatureFlags;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/FeatureFlags;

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
