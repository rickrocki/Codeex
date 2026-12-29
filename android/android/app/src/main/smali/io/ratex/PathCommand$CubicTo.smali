.class public final Lio/ratex/PathCommand$CubicTo;
.super Lio/ratex/PathCommand;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/PathCommand;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "CubicTo"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/PathCommand$CubicTo$$serializer;,
        Lio/ratex/PathCommand$CubicTo$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lio/ratex/PathCommand$CubicTo$Companion;


# instance fields
.field private final x:D

.field private final x1:D

.field private final x2:D

.field private final y:D

.field private final y1:D

.field private final y2:D


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/PathCommand$CubicTo$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/PathCommand$CubicTo$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/PathCommand$CubicTo;->Companion:Lio/ratex/PathCommand$CubicTo$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(DDDDDD)V
    .locals 1

    const/4 v0, 0x0

    .line 36
    invoke-direct {p0, v0}, Lio/ratex/PathCommand;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 37
    iput-wide p1, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

    iput-wide p3, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 38
    iput-wide p5, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    iput-wide p7, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 39
    iput-wide p9, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    iput-wide p11, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    return-void
.end method

.method public synthetic constructor <init>(IDDDDDDLek2;)V
    .locals 2

    .line 1
    and-int/lit8 v0, p1, 0x3f

    .line 2
    .line 3
    const/16 v1, 0x3f

    .line 4
    .line 5
    if-ne v1, v0, :cond_0

    .line 6
    .line 7
    move-object/from16 v0, p14

    .line 8
    .line 9
    invoke-direct {p0, p1, v0}, Lio/ratex/PathCommand;-><init>(ILek2;)V

    .line 10
    .line 11
    .line 12
    iput-wide p2, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

    .line 13
    .line 14
    iput-wide p4, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 15
    .line 16
    iput-wide p6, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    .line 17
    .line 18
    iput-wide p8, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 19
    .line 20
    iput-wide p10, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 21
    .line 22
    iput-wide p12, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    sget-object p0, Lio/ratex/PathCommand$CubicTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$CubicTo$$serializer;

    .line 26
    .line 27
    invoke-virtual {p0}, Lio/ratex/PathCommand$CubicTo$$serializer;->getDescriptor()Lak2;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p1, v1, p0}, Lhv3;->c(IILak2;)V

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    throw p0
.end method

.method public static synthetic copy$default(Lio/ratex/PathCommand$CubicTo;DDDDDDILjava/lang/Object;)Lio/ratex/PathCommand$CubicTo;
    .locals 13

    .line 1
    and-int/lit8 v0, p13, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p13, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p1, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 13
    .line 14
    move-wide v3, p1

    .line 15
    goto :goto_0

    .line 16
    :cond_1
    move-wide/from16 v3, p3

    .line 17
    .line 18
    :goto_0
    and-int/lit8 p1, p13, 0x4

    .line 19
    .line 20
    if-eqz p1, :cond_2

    .line 21
    .line 22
    iget-wide p1, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    .line 23
    .line 24
    move-wide v5, p1

    .line 25
    goto :goto_1

    .line 26
    :cond_2
    move-wide/from16 v5, p5

    .line 27
    .line 28
    :goto_1
    and-int/lit8 p1, p13, 0x8

    .line 29
    .line 30
    if-eqz p1, :cond_3

    .line 31
    .line 32
    iget-wide p1, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 33
    .line 34
    move-wide v7, p1

    .line 35
    goto :goto_2

    .line 36
    :cond_3
    move-wide/from16 v7, p7

    .line 37
    .line 38
    :goto_2
    and-int/lit8 p1, p13, 0x10

    .line 39
    .line 40
    if-eqz p1, :cond_4

    .line 41
    .line 42
    iget-wide p1, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 43
    .line 44
    move-wide v9, p1

    .line 45
    goto :goto_3

    .line 46
    :cond_4
    move-wide/from16 v9, p9

    .line 47
    .line 48
    :goto_3
    and-int/lit8 p1, p13, 0x20

    .line 49
    .line 50
    if-eqz p1, :cond_5

    .line 51
    .line 52
    iget-wide p1, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 53
    .line 54
    move-wide v11, p1

    .line 55
    :goto_4
    move-object v0, p0

    .line 56
    goto :goto_5

    .line 57
    :cond_5
    move-wide/from16 v11, p11

    .line 58
    .line 59
    goto :goto_4

    .line 60
    :goto_5
    invoke-virtual/range {v0 .. v12}, Lio/ratex/PathCommand$CubicTo;->copy(DDDDDD)Lio/ratex/PathCommand$CubicTo;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/PathCommand$CubicTo;Lr40;Lak2;)V
    .locals 2

    .line 1
    invoke-static {p0, p1, p2}, Lio/ratex/PathCommand;->write$Self(Lio/ratex/PathCommand;Lr40;Lak2;)V

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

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
    invoke-interface {p1}, Lr40;->b()V

    .line 19
    .line 20
    .line 21
    invoke-interface {p1}, Lr40;->b()V

    .line 22
    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component6()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(DDDDDD)Lio/ratex/PathCommand$CubicTo;
    .locals 0

    .line 1
    new-instance p0, Lio/ratex/PathCommand$CubicTo;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p12}, Lio/ratex/PathCommand$CubicTo;-><init>(DDDDDD)V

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
    instance-of v1, p1, Lio/ratex/PathCommand$CubicTo;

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
    check-cast p1, Lio/ratex/PathCommand$CubicTo;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/PathCommand$CubicTo;->x1:D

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
    iget-wide v3, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 25
    .line 26
    iget-wide v5, p1, Lio/ratex/PathCommand$CubicTo;->y1:D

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
    iget-wide v3, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    .line 36
    .line 37
    iget-wide v5, p1, Lio/ratex/PathCommand$CubicTo;->x2:D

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
    iget-wide v3, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 47
    .line 48
    iget-wide v5, p1, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 49
    .line 50
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-eqz v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-wide v3, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 58
    .line 59
    iget-wide v5, p1, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 60
    .line 61
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eqz v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-wide v3, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 69
    .line 70
    iget-wide p0, p1, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 71
    .line 72
    invoke-static {v3, v4, p0, p1}, Ljava/lang/Double;->compare(DD)I

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    if-eqz p0, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    return v0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getX1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getX2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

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
    iget-wide v2, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-wide v2, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 29
    .line 30
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-wide v1, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 35
    .line 36
    invoke-static {v1, v2}, Ljava/lang/Double;->hashCode(D)I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    add-int/2addr p0, v0

    .line 41
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 13

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$CubicTo;->x1:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/PathCommand$CubicTo;->y1:D

    .line 4
    .line 5
    iget-wide v4, p0, Lio/ratex/PathCommand$CubicTo;->x2:D

    .line 6
    .line 7
    iget-wide v6, p0, Lio/ratex/PathCommand$CubicTo;->y2:D

    .line 8
    .line 9
    iget-wide v8, p0, Lio/ratex/PathCommand$CubicTo;->x:D

    .line 10
    .line 11
    iget-wide v10, p0, Lio/ratex/PathCommand$CubicTo;->y:D

    .line 12
    .line 13
    const-string p0, "CubicTo(x1="

    .line 14
    .line 15
    const-string v12, ", y1="

    .line 16
    .line 17
    invoke-static {v0, v1, p0, v12}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string v0, ", x2="

    .line 25
    .line 26
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {p0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string v0, ", y2="

    .line 33
    .line 34
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string v0, ", x="

    .line 41
    .line 42
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {p0, v8, v9}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string v0, ", y="

    .line 49
    .line 50
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {p0, v10, v11}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string v0, ")"

    .line 57
    .line 58
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0
.end method
