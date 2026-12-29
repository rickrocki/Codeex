.class public final Lio/ratex/PathCommand$QuadTo;
.super Lio/ratex/PathCommand;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/PathCommand;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "QuadTo"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/PathCommand$QuadTo$$serializer;,
        Lio/ratex/PathCommand$QuadTo$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lio/ratex/PathCommand$QuadTo$Companion;


# instance fields
.field private final x:D

.field private final x1:D

.field private final y:D

.field private final y1:D


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/PathCommand$QuadTo$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/PathCommand$QuadTo$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/PathCommand$QuadTo;->Companion:Lio/ratex/PathCommand$QuadTo$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(DDDD)V
    .locals 1

    const/4 v0, 0x0

    .line 30
    invoke-direct {p0, v0}, Lio/ratex/PathCommand;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 31
    iput-wide p1, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    iput-wide p3, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 32
    iput-wide p5, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    iput-wide p7, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    return-void
.end method

.method public synthetic constructor <init>(IDDDDLek2;)V
    .locals 2

    .line 1
    and-int/lit8 v0, p1, 0xf

    .line 2
    .line 3
    const/16 v1, 0xf

    .line 4
    .line 5
    if-ne v1, v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0, p1, p10}, Lio/ratex/PathCommand;-><init>(ILek2;)V

    .line 8
    .line 9
    .line 10
    iput-wide p2, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    .line 11
    .line 12
    iput-wide p4, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 13
    .line 14
    iput-wide p6, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    .line 15
    .line 16
    iput-wide p8, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    sget-object p0, Lio/ratex/PathCommand$QuadTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$QuadTo$$serializer;

    .line 20
    .line 21
    invoke-virtual {p0}, Lio/ratex/PathCommand$QuadTo$$serializer;->getDescriptor()Lak2;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p1, v1, p0}, Lhv3;->c(IILak2;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    throw p0
.end method

.method public static synthetic copy$default(Lio/ratex/PathCommand$QuadTo;DDDDILjava/lang/Object;)Lio/ratex/PathCommand$QuadTo;
    .locals 9

    .line 1
    and-int/lit8 v0, p9, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p9, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p3, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 13
    .line 14
    :cond_1
    move-wide v3, p3

    .line 15
    and-int/lit8 p1, p9, 0x4

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-wide p5, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    .line 20
    .line 21
    :cond_2
    move-wide v5, p5

    .line 22
    and-int/lit8 p1, p9, 0x8

    .line 23
    .line 24
    if-eqz p1, :cond_3

    .line 25
    .line 26
    iget-wide p1, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 27
    .line 28
    move-wide v7, p1

    .line 29
    :goto_0
    move-object v0, p0

    .line 30
    goto :goto_1

    .line 31
    :cond_3
    move-wide/from16 v7, p7

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :goto_1
    invoke-virtual/range {v0 .. v8}, Lio/ratex/PathCommand$QuadTo;->copy(DDDD)Lio/ratex/PathCommand$QuadTo;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/PathCommand$QuadTo;Lr40;Lak2;)V
    .locals 2

    .line 1
    invoke-static {p0, p1, p2}, Lio/ratex/PathCommand;->write$Self(Lio/ratex/PathCommand;Lr40;Lak2;)V

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    .line 5
    .line 6
    invoke-interface {p1}, Lr40;->b()V

    .line 7
    .line 8
    .line 9
    invoke-interface {p1}, Lr40;->b()V

    .line 10
    .line 11
    .line 12
    invoke-interface {p1}, Lr40;->b()V

    .line 13
    .line 14
    .line 15
    invoke-interface {p1}, Lr40;->b()V

    .line 16
    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(DDDD)Lio/ratex/PathCommand$QuadTo;
    .locals 0

    .line 1
    new-instance p0, Lio/ratex/PathCommand$QuadTo;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p8}, Lio/ratex/PathCommand$QuadTo;-><init>(DDDD)V

    .line 4
    .line 5
    .line 6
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
    instance-of v1, p1, Lio/ratex/PathCommand$QuadTo;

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
    check-cast p1, Lio/ratex/PathCommand$QuadTo;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/PathCommand$QuadTo;->x1:D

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
    iget-wide v3, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 25
    .line 26
    iget-wide v5, p1, Lio/ratex/PathCommand$QuadTo;->y1:D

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
    iget-wide v3, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    .line 36
    .line 37
    iget-wide v5, p1, Lio/ratex/PathCommand$QuadTo;->x:D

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
    iget-wide v3, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 47
    .line 48
    iget-wide p0, p1, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 49
    .line 50
    invoke-static {v3, v4, p0, p1}, Ljava/lang/Double;->compare(DD)I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    if-eqz p0, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    return v0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getX1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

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
    iget-wide v2, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v1, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 23
    .line 24
    invoke-static {v1, v2}, Ljava/lang/Double;->hashCode(D)I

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
    .locals 9

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$QuadTo;->x1:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/PathCommand$QuadTo;->y1:D

    .line 4
    .line 5
    iget-wide v4, p0, Lio/ratex/PathCommand$QuadTo;->x:D

    .line 6
    .line 7
    iget-wide v6, p0, Lio/ratex/PathCommand$QuadTo;->y:D

    .line 8
    .line 9
    const-string p0, "QuadTo(x1="

    .line 10
    .line 11
    const-string v8, ", y1="

    .line 12
    .line 13
    invoke-static {v0, v1, p0, v8}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string v0, ", x="

    .line 21
    .line 22
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    const-string v0, ", y="

    .line 29
    .line 30
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {p0, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    const-string v0, ")"

    .line 37
    .line 38
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0
.end method
