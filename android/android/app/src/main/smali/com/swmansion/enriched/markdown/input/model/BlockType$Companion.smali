.class public final Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/input/model/BlockType;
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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final forHeadingLevel(I)Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getHEADINGS()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    add-int/lit8 p1, p1, -0x1

    .line 6
    .line 7
    invoke-static {p1, p0}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 12
    .line 13
    return-object p0
.end method

.method public final getANCHORED()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/model/BlockType;->access$getANCHORED$cp()Ljava/util/Set;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getHEADINGS()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/model/BlockType;->access$getHEADINGS$cp()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final getLIST_ITEMS()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/model/BlockType;->access$getLIST_ITEMS$cp()Ljava/util/Set;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method
