.class public final enum Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

.field public static final Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay$Companion;

.field public static final enum PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

.field public static final enum SOLID:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;


# instance fields
.field private final createStrategy:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field


# direct methods
.method private static final synthetic $values()[Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
    .locals 2

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->SOLID:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 4
    .line 5
    filled-new-array {v0, v1}, [Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    new-instance v1, Lbb2;

    .line 4
    .line 5
    const/4 v2, 0x5

    .line 6
    invoke-direct {v1, v2}, Lbb2;-><init>(B)V

    .line 7
    .line 8
    .line 9
    const-string v2, "PARTICLES"

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    invoke-direct {v0, v2, v3, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;-><init>(Ljava/lang/String;ILkotlin/jvm/functions/Function1;)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 16
    .line 17
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 18
    .line 19
    new-instance v1, Lbb2;

    .line 20
    .line 21
    const/4 v2, 0x6

    .line 22
    invoke-direct {v1, v2}, Lbb2;-><init>(B)V

    .line 23
    .line 24
    .line 25
    const-string v2, "SOLID"

    .line 26
    .line 27
    const/4 v3, 0x1

    .line 28
    invoke-direct {v0, v2, v3, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;-><init>(Ljava/lang/String;ILkotlin/jvm/functions/Function1;)V

    .line 29
    .line 30
    .line 31
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->SOLID:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 32
    .line 33
    invoke-static {}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->$values()[Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->$VALUES:[Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 38
    .line 39
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 44
    .line 45
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay$Companion;

    .line 46
    .line 47
    const/4 v1, 0x0

    .line 48
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 49
    .line 50
    .line 51
    sput-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay$Companion;

    .line 52
    .line 53
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;ILkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->createStrategy:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    return-void
.end method

.method private static final _init_$lambda$0(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;-><init>(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)V

    .line 7
    .line 8
    .line 9
    return-object v0
.end method

.method private static final _init_$lambda$1(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;-><init>()V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->_init_$lambda$1(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->_init_$lambda$0(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static getEntries()Lkotlin/enums/EnumEntries;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/enums/EnumEntries;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
    .locals 1

    .line 1
    const-class v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->$VALUES:[Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getCreateStrategy$com_dsh_mobile_react_native_enriched_markdown_release()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->createStrategy:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method
