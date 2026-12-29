.class public final Lio/ratex/DisplayList;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/DisplayList$$serializer;,
        Lio/ratex/DisplayList$Companion;
    }
.end annotation


# static fields
.field private static final $childSerializers:[Lrj1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "[",
            "Lrj1;"
        }
    .end annotation
.end field

.field public static final Companion:Lio/ratex/DisplayList$Companion;


# instance fields
.field private final depth:D

.field private final height:D

.field private final items:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lio/ratex/DisplayItem;",
            ">;"
        }
    .end annotation
.end field

.field private final width:D


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/DisplayList$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/DisplayList$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/DisplayList;->Companion:Lio/ratex/DisplayList$Companion;

    .line 8
    .line 9
    new-instance v0, Lsa;

    .line 10
    .line 11
    sget-object v2, Lio/ratex/DisplayItem;->Companion:Lio/ratex/DisplayItem$Companion;

    .line 12
    .line 13
    invoke-virtual {v2}, Lio/ratex/DisplayItem$Companion;->serializer()Lrj1;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-direct {v0, v2}, Lsa;-><init>(Lrj1;)V

    .line 18
    .line 19
    .line 20
    const/4 v2, 0x4

    .line 21
    new-array v2, v2, [Lrj1;

    .line 22
    .line 23
    const/4 v3, 0x0

    .line 24
    aput-object v1, v2, v3

    .line 25
    .line 26
    const/4 v3, 0x1

    .line 27
    aput-object v1, v2, v3

    .line 28
    .line 29
    const/4 v3, 0x2

    .line 30
    aput-object v1, v2, v3

    .line 31
    .line 32
    const/4 v1, 0x3

    .line 33
    aput-object v0, v2, v1

    .line 34
    .line 35
    sput-object v2, Lio/ratex/DisplayList;->$childSerializers:[Lrj1;

    .line 36
    .line 37
    return-void
.end method

.method public constructor <init>(DDDLjava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDD",
            "Ljava/util/List<",
            "+",
            "Lio/ratex/DisplayItem;",
            ">;)V"
        }
    .end annotation

    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 31
    iput-wide p1, p0, Lio/ratex/DisplayList;->width:D

    .line 32
    iput-wide p3, p0, Lio/ratex/DisplayList;->height:D

    .line 33
    iput-wide p5, p0, Lio/ratex/DisplayList;->depth:D

    .line 34
    iput-object p7, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    return-void
.end method

.method public synthetic constructor <init>(IDDDLjava/util/List;Lek2;)V
    .locals 1

    .line 1
    and-int/lit8 p9, p1, 0xf

    .line 2
    .line 3
    const/16 v0, 0xf

    .line 4
    .line 5
    if-ne v0, p9, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-wide p2, p0, Lio/ratex/DisplayList;->width:D

    .line 11
    .line 12
    iput-wide p4, p0, Lio/ratex/DisplayList;->height:D

    .line 13
    .line 14
    iput-wide p6, p0, Lio/ratex/DisplayList;->depth:D

    .line 15
    .line 16
    iput-object p8, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    sget-object p0, Lio/ratex/DisplayList$$serializer;->INSTANCE:Lio/ratex/DisplayList$$serializer;

    .line 20
    .line 21
    invoke-virtual {p0}, Lio/ratex/DisplayList$$serializer;->getDescriptor()Lak2;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p1, v0, p0}, Lhv3;->c(IILak2;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    throw p0
.end method

.method public static final synthetic access$get$childSerializers$cp()[Lrj1;
    .locals 1

    .line 1
    sget-object v0, Lio/ratex/DisplayList;->$childSerializers:[Lrj1;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic copy$default(Lio/ratex/DisplayList;DDDLjava/util/List;ILjava/lang/Object;)Lio/ratex/DisplayList;
    .locals 8

    .line 1
    and-int/lit8 v0, p8, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/DisplayList;->width:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p8, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p3, p0, Lio/ratex/DisplayList;->height:D

    .line 13
    .line 14
    :cond_1
    move-wide v3, p3

    .line 15
    and-int/lit8 p1, p8, 0x4

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-wide p5, p0, Lio/ratex/DisplayList;->depth:D

    .line 20
    .line 21
    :cond_2
    move-wide v5, p5

    .line 22
    and-int/lit8 p1, p8, 0x8

    .line 23
    .line 24
    if-eqz p1, :cond_3

    .line 25
    .line 26
    iget-object p7, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 27
    .line 28
    :cond_3
    move-object v0, p0

    .line 29
    move-object v7, p7

    .line 30
    invoke-virtual/range {v0 .. v7}, Lio/ratex/DisplayList;->copy(DDDLjava/util/List;)Lio/ratex/DisplayList;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/DisplayList;Lr40;Lak2;)V
    .locals 2

    .line 1
    sget-object p2, Lio/ratex/DisplayList;->$childSerializers:[Lrj1;

    .line 2
    .line 3
    iget-wide v0, p0, Lio/ratex/DisplayList;->width:D

    .line 4
    .line 5
    invoke-interface {p1}, Lr40;->b()V

    .line 6
    .line 7
    .line 8
    invoke-interface {p1}, Lr40;->b()V

    .line 9
    .line 10
    .line 11
    invoke-interface {p1}, Lr40;->b()V

    .line 12
    .line 13
    .line 14
    const/4 p0, 0x3

    .line 15
    aget-object p0, p2, p0

    .line 16
    .line 17
    invoke-interface {p1}, Lr40;->a()V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->depth:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lio/ratex/DisplayItem;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(DDDLjava/util/List;)Lio/ratex/DisplayList;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDD",
            "Ljava/util/List<",
            "+",
            "Lio/ratex/DisplayItem;",
            ">;)",
            "Lio/ratex/DisplayList;"
        }
    .end annotation

    .line 1
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lio/ratex/DisplayList;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p7}, Lio/ratex/DisplayList;-><init>(DDDLjava/util/List;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lio/ratex/DisplayList;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lio/ratex/DisplayList;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/DisplayList;->width:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/DisplayList;->width:D

    .line 16
    .line 17
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-wide v3, p0, Lio/ratex/DisplayList;->height:D

    .line 25
    .line 26
    iget-wide v5, p1, Lio/ratex/DisplayList;->height:D

    .line 27
    .line 28
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-wide v3, p0, Lio/ratex/DisplayList;->depth:D

    .line 36
    .line 37
    iget-wide v5, p1, Lio/ratex/DisplayList;->depth:D

    .line 38
    .line 39
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object p0, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 47
    .line 48
    iget-object p1, p1, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 49
    .line 50
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    if-nez p0, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    return v0
.end method

.method public final getDepth()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->depth:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getItems()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lio/ratex/DisplayItem;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->width:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->hashCode(D)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-wide v2, p0, Lio/ratex/DisplayList;->height:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lio/ratex/DisplayList;->depth:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object p0, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    add-int/2addr p0, v0

    .line 29
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayList;->width:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/DisplayList;->height:D

    .line 4
    .line 5
    iget-wide v4, p0, Lio/ratex/DisplayList;->depth:D

    .line 6
    .line 7
    iget-object p0, p0, Lio/ratex/DisplayList;->items:Ljava/util/List;

    .line 8
    .line 9
    const-string v6, "DisplayList(width="

    .line 10
    .line 11
    const-string v7, ", height="

    .line 12
    .line 13
    invoke-static {v0, v1, v6, v7}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string v1, ", depth="

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    const-string v1, ", items="

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    const-string p0, ")"

    .line 37
    .line 38
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0
.end method
