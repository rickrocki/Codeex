.class final Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Source"
.end annotation


# instance fields
.field private final checkedAt:J

.field private final failed:Z

.field private final imageKey:Ljava/lang/String;

.field private final isFile:Z


# direct methods
.method public constructor <init>(Ljava/lang/String;JZZ)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->imageKey:Ljava/lang/String;

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->checkedAt:J

    .line 10
    .line 11
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->failed:Z

    .line 12
    .line 13
    iput-boolean p5, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->isFile:Z

    .line 14
    .line 15
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;JZZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 6

    and-int/lit8 p6, p6, 0x8

    if-eqz p6, :cond_0

    const/4 p5, 0x0

    :cond_0
    move-object v0, p0

    move-object v1, p1

    move-wide v2, p2

    move v4, p4

    move v5, p5

    .line 16
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;-><init>(Ljava/lang/String;JZZ)V

    return-void
.end method


# virtual methods
.method public final getCheckedAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->checkedAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getFailed()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->failed:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getImageKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->imageKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isFile()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->isFile:Z

    .line 2
    .line 3
    return p0
.end method
