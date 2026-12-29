.class public final Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromString(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;
    .locals 0

    .line 1
    const-string p0, "hidden"

    .line 2
    .line 3
    invoke-static {p1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->HIDDEN:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 13
    .line 14
    return-object p0
.end method
