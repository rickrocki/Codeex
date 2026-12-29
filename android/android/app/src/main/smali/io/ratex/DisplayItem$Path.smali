.class public final Lio/ratex/DisplayItem$Path;
.super Lio/ratex/DisplayItem;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Path"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/DisplayItem$Path$$serializer;,
        Lio/ratex/DisplayItem$Path$Companion;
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

.field public static final Companion:Lio/ratex/DisplayItem$Path$Companion;


# instance fields
.field private final color:Lio/ratex/RaTeXColor;

.field private final commands:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lio/ratex/PathCommand;",
            ">;"
        }
    .end annotation
.end field

.field private final fill:Z

.field private final x:D

.field private final y:D


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$Path$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/DisplayItem$Path$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/DisplayItem$Path;->Companion:Lio/ratex/DisplayItem$Path$Companion;

    .line 8
    .line 9
    new-instance v0, Lsa;

    .line 10
    .line 11
    sget-object v2, Lio/ratex/PathCommand;->Companion:Lio/ratex/PathCommand$Companion;

    .line 12
    .line 13
    invoke-virtual {v2}, Lio/ratex/PathCommand$Companion;->serializer()Lrj1;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-direct {v0, v2}, Lsa;-><init>(Lrj1;)V

    .line 18
    .line 19
    .line 20
    const/4 v2, 0x5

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
    aput-object v0, v2, v3

    .line 31
    .line 32
    const/4 v0, 0x3

    .line 33
    aput-object v1, v2, v0

    .line 34
    .line 35
    const/4 v0, 0x4

    .line 36
    aput-object v1, v2, v0

    .line 37
    .line 38
    sput-object v2, Lio/ratex/DisplayItem$Path;->$childSerializers:[Lrj1;

    .line 39
    .line 40
    return-void
.end method

.method public constructor <init>(DDLjava/util/List;ZLio/ratex/RaTeXColor;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD",
            "Ljava/util/List<",
            "+",
            "Lio/ratex/PathCommand;",
            ">;Z",
            "Lio/ratex/RaTeXColor;",
            ")V"
        }
    .end annotation

    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 32
    invoke-direct {p0, v0}, Lio/ratex/DisplayItem;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 33
    iput-wide p1, p0, Lio/ratex/DisplayItem$Path;->x:D

    .line 34
    iput-wide p3, p0, Lio/ratex/DisplayItem$Path;->y:D

    .line 35
    iput-object p5, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 36
    iput-boolean p6, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 37
    iput-object p7, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    return-void
.end method

.method public synthetic constructor <init>(IDDLjava/util/List;ZLio/ratex/RaTeXColor;Lek2;)V
    .locals 2

    .line 1
    and-int/lit8 v0, p1, 0x1f

    .line 2
    .line 3
    const/16 v1, 0x1f

    .line 4
    .line 5
    if-ne v1, v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0, p1, p9}, Lio/ratex/DisplayItem;-><init>(ILek2;)V

    .line 8
    .line 9
    .line 10
    iput-wide p2, p0, Lio/ratex/DisplayItem$Path;->x:D

    .line 11
    .line 12
    iput-wide p4, p0, Lio/ratex/DisplayItem$Path;->y:D

    .line 13
    .line 14
    iput-object p6, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 15
    .line 16
    iput-boolean p7, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 17
    .line 18
    iput-object p8, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    sget-object p0, Lio/ratex/DisplayItem$Path$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Path$$serializer;

    .line 22
    .line 23
    invoke-virtual {p0}, Lio/ratex/DisplayItem$Path$$serializer;->getDescriptor()Lak2;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-static {p1, v1, p0}, Lhv3;->c(IILak2;)V

    .line 28
    .line 29
    .line 30
    const/4 p0, 0x0

    .line 31
    throw p0
.end method

.method public static final synthetic access$get$childSerializers$cp()[Lrj1;
    .locals 1

    .line 1
    sget-object v0, Lio/ratex/DisplayItem$Path;->$childSerializers:[Lrj1;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic copy$default(Lio/ratex/DisplayItem$Path;DDLjava/util/List;ZLio/ratex/RaTeXColor;ILjava/lang/Object;)Lio/ratex/DisplayItem$Path;
    .locals 8

    .line 1
    and-int/lit8 v0, p8, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/DisplayItem$Path;->x:D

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
    iget-wide p3, p0, Lio/ratex/DisplayItem$Path;->y:D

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
    iget-object p5, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 20
    .line 21
    :cond_2
    move-object v5, p5

    .line 22
    and-int/lit8 p1, p8, 0x8

    .line 23
    .line 24
    if-eqz p1, :cond_3

    .line 25
    .line 26
    iget-boolean p6, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 27
    .line 28
    :cond_3
    move v6, p6

    .line 29
    and-int/lit8 p1, p8, 0x10

    .line 30
    .line 31
    if-eqz p1, :cond_4

    .line 32
    .line 33
    iget-object p7, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 34
    .line 35
    :cond_4
    move-object v0, p0

    .line 36
    move-object v7, p7

    .line 37
    invoke-virtual/range {v0 .. v7}, Lio/ratex/DisplayItem$Path;->copy(DDLjava/util/List;ZLio/ratex/RaTeXColor;)Lio/ratex/DisplayItem$Path;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/DisplayItem$Path;Lr40;Lak2;)V
    .locals 2

    .line 1
    invoke-static {p0, p1, p2}, Lio/ratex/DisplayItem;->write$Self(Lio/ratex/DisplayItem;Lr40;Lak2;)V

    .line 2
    .line 3
    .line 4
    sget-object p2, Lio/ratex/DisplayItem$Path;->$childSerializers:[Lrj1;

    .line 5
    .line 6
    iget-wide v0, p0, Lio/ratex/DisplayItem$Path;->x:D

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
    const/4 p0, 0x2

    .line 15
    aget-object p0, p2, p0

    .line 16
    .line 17
    invoke-interface {p1}, Lr40;->a()V

    .line 18
    .line 19
    .line 20
    invoke-interface {p1}, Lr40;->d()V

    .line 21
    .line 22
    .line 23
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 24
    .line 25
    invoke-interface {p1}, Lr40;->a()V

    .line 26
    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Path;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Path;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lio/ratex/PathCommand;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(DDLjava/util/List;ZLio/ratex/RaTeXColor;)Lio/ratex/DisplayItem$Path;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD",
            "Ljava/util/List<",
            "+",
            "Lio/ratex/PathCommand;",
            ">;Z",
            "Lio/ratex/RaTeXColor;",
            ")",
            "Lio/ratex/DisplayItem$Path;"
        }
    .end annotation

    .line 1
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lio/ratex/DisplayItem$Path;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p7}, Lio/ratex/DisplayItem$Path;-><init>(DDLjava/util/List;ZLio/ratex/RaTeXColor;)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lio/ratex/DisplayItem$Path;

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
    check-cast p1, Lio/ratex/DisplayItem$Path;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/DisplayItem$Path;->x:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/DisplayItem$Path;->x:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$Path;->y:D

    .line 25
    .line 26
    iget-wide v5, p1, Lio/ratex/DisplayItem$Path;->y:D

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
    iget-object v1, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 36
    .line 37
    iget-object v3, p1, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-boolean v1, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 47
    .line 48
    iget-boolean v3, p1, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 49
    .line 50
    if-eq v1, v3, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget-object p0, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 54
    .line 55
    iget-object p1, p1, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 56
    .line 57
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    if-nez p0, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    return v0
.end method

.method public final getColor()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCommands()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lio/ratex/PathCommand;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFill()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Path;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Path;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Path;->x:D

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
    iget-wide v2, p0, Lio/ratex/DisplayItem$Path;->y:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lc70;->d(IILjava/util/List;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-boolean v2, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object p0, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 29
    .line 30
    invoke-virtual {p0}, Lio/ratex/RaTeXColor;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Path;->x:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/DisplayItem$Path;->y:D

    .line 4
    .line 5
    iget-object v4, p0, Lio/ratex/DisplayItem$Path;->commands:Ljava/util/List;

    .line 6
    .line 7
    iget-boolean v5, p0, Lio/ratex/DisplayItem$Path;->fill:Z

    .line 8
    .line 9
    iget-object p0, p0, Lio/ratex/DisplayItem$Path;->color:Lio/ratex/RaTeXColor;

    .line 10
    .line 11
    const-string v6, "Path(x="

    .line 12
    .line 13
    const-string v7, ", y="

    .line 14
    .line 15
    invoke-static {v0, v1, v6, v7}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string v1, ", commands="

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v1, ", fill="

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string v1, ", color="

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    const-string p0, ")"

    .line 47
    .line 48
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method
