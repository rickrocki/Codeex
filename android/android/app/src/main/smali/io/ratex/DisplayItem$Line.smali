.class public final Lio/ratex/DisplayItem$Line;
.super Lio/ratex/DisplayItem;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Line"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/DisplayItem$Line$$serializer;,
        Lio/ratex/DisplayItem$Line$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lio/ratex/DisplayItem$Line$Companion;


# instance fields
.field private final color:Lio/ratex/RaTeXColor;

.field private final dashed:Z

.field private final thickness:D

.field private final width:D

.field private final x:D

.field private final y:D


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$Line$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/DisplayItem$Line$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/DisplayItem$Line;->Companion:Lio/ratex/DisplayItem$Line$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(DDDDLio/ratex/RaTeXColor;Z)V
    .locals 1

    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 43
    invoke-direct {p0, v0}, Lio/ratex/DisplayItem;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 44
    iput-wide p1, p0, Lio/ratex/DisplayItem$Line;->x:D

    .line 45
    iput-wide p3, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 46
    iput-wide p5, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 47
    iput-wide p7, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 48
    iput-object p9, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 49
    iput-boolean p10, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    return-void
.end method

.method public synthetic constructor <init>(DDDDLio/ratex/RaTeXColor;ZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 12

    and-int/lit8 v0, p11, 0x20

    if-eqz v0, :cond_0

    const/4 v0, 0x0

    move v11, v0

    :goto_0
    move-object v1, p0

    move-wide v2, p1

    move-wide v4, p3

    move-wide/from16 v6, p5

    move-wide/from16 v8, p7

    move-object/from16 v10, p9

    goto :goto_1

    :cond_0
    move/from16 v11, p10

    goto :goto_0

    .line 42
    :goto_1
    invoke-direct/range {v1 .. v11}, Lio/ratex/DisplayItem$Line;-><init>(DDDDLio/ratex/RaTeXColor;Z)V

    return-void
.end method

.method public synthetic constructor <init>(IDDDDLio/ratex/RaTeXColor;ZLek2;)V
    .locals 2

    .line 1
    and-int/lit8 v0, p1, 0x1f

    .line 2
    .line 3
    const/16 v1, 0x1f

    .line 4
    .line 5
    if-ne v1, v0, :cond_1

    .line 6
    .line 7
    invoke-direct {p0, p1, p12}, Lio/ratex/DisplayItem;-><init>(ILek2;)V

    .line 8
    .line 9
    .line 10
    iput-wide p2, p0, Lio/ratex/DisplayItem$Line;->x:D

    .line 11
    .line 12
    iput-wide p4, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 13
    .line 14
    iput-wide p6, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 15
    .line 16
    iput-wide p8, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 17
    .line 18
    iput-object p10, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 19
    .line 20
    and-int/lit8 p1, p1, 0x20

    .line 21
    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    const/4 p1, 0x0

    .line 25
    iput-boolean p1, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    iput-boolean p11, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 29
    .line 30
    return-void

    .line 31
    :cond_1
    sget-object p0, Lio/ratex/DisplayItem$Line$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Line$$serializer;

    .line 32
    .line 33
    invoke-virtual {p0}, Lio/ratex/DisplayItem$Line$$serializer;->getDescriptor()Lak2;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-static {p1, v1, p0}, Lhv3;->c(IILak2;)V

    .line 38
    .line 39
    .line 40
    const/4 p0, 0x0

    .line 41
    throw p0
.end method

.method public static synthetic copy$default(Lio/ratex/DisplayItem$Line;DDDDLio/ratex/RaTeXColor;ZILjava/lang/Object;)Lio/ratex/DisplayItem$Line;
    .locals 11

    .line 1
    and-int/lit8 v0, p11, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/DisplayItem$Line;->x:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p11, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p3, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 13
    .line 14
    :cond_1
    move-wide v3, p3

    .line 15
    and-int/lit8 p1, p11, 0x4

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-wide p1, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 20
    .line 21
    move-wide v5, p1

    .line 22
    goto :goto_0

    .line 23
    :cond_2
    move-wide/from16 v5, p5

    .line 24
    .line 25
    :goto_0
    and-int/lit8 p1, p11, 0x8

    .line 26
    .line 27
    if-eqz p1, :cond_3

    .line 28
    .line 29
    iget-wide p1, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 30
    .line 31
    move-wide v7, p1

    .line 32
    goto :goto_1

    .line 33
    :cond_3
    move-wide/from16 v7, p7

    .line 34
    .line 35
    :goto_1
    and-int/lit8 p1, p11, 0x10

    .line 36
    .line 37
    if-eqz p1, :cond_4

    .line 38
    .line 39
    iget-object p1, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 40
    .line 41
    move-object v9, p1

    .line 42
    goto :goto_2

    .line 43
    :cond_4
    move-object/from16 v9, p9

    .line 44
    .line 45
    :goto_2
    and-int/lit8 p1, p11, 0x20

    .line 46
    .line 47
    if-eqz p1, :cond_5

    .line 48
    .line 49
    iget-boolean p1, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 50
    .line 51
    move v10, p1

    .line 52
    :goto_3
    move-object v0, p0

    .line 53
    goto :goto_4

    .line 54
    :cond_5
    move/from16 v10, p10

    .line 55
    .line 56
    goto :goto_3

    .line 57
    :goto_4
    invoke-virtual/range {v0 .. v10}, Lio/ratex/DisplayItem$Line;->copy(DDDDLio/ratex/RaTeXColor;Z)Lio/ratex/DisplayItem$Line;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/DisplayItem$Line;Lr40;Lak2;)V
    .locals 2

    .line 1
    invoke-static {p0, p1, p2}, Lio/ratex/DisplayItem;->write$Self(Lio/ratex/DisplayItem;Lr40;Lak2;)V

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->x:D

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
    sget-object p2, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 19
    .line 20
    invoke-interface {p1}, Lr40;->a()V

    .line 21
    .line 22
    .line 23
    invoke-interface {p1}, Lr40;->g()Z

    .line 24
    .line 25
    .line 26
    move-result p2

    .line 27
    if-nez p2, :cond_0

    .line 28
    .line 29
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 30
    .line 31
    if-eqz p0, :cond_1

    .line 32
    .line 33
    :cond_0
    invoke-interface {p1}, Lr40;->d()V

    .line 34
    .line 35
    .line 36
    :cond_1
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(DDDDLio/ratex/RaTeXColor;Z)Lio/ratex/DisplayItem$Line;
    .locals 0

    .line 1
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lio/ratex/DisplayItem$Line;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p10}, Lio/ratex/DisplayItem$Line;-><init>(DDDDLio/ratex/RaTeXColor;Z)V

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
    instance-of v1, p1, Lio/ratex/DisplayItem$Line;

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
    check-cast p1, Lio/ratex/DisplayItem$Line;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/DisplayItem$Line;->x:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/DisplayItem$Line;->x:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 25
    .line 26
    iget-wide v5, p1, Lio/ratex/DisplayItem$Line;->y:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 36
    .line 37
    iget-wide v5, p1, Lio/ratex/DisplayItem$Line;->width:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 47
    .line 48
    iget-wide v5, p1, Lio/ratex/DisplayItem$Line;->thickness:D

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
    iget-object v1, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 58
    .line 59
    iget-object v3, p1, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 60
    .line 61
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-nez v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 69
    .line 70
    iget-boolean p1, p1, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 71
    .line 72
    if-eq p0, p1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    return v0
.end method

.method public final getColor()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDashed()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getThickness()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->x:D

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
    iget-wide v2, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 29
    .line 30
    invoke-virtual {v2}, Lio/ratex/RaTeXColor;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    add-int/2addr v2, v0

    .line 35
    mul-int/2addr v2, v1

    .line 36
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 37
    .line 38
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    add-int/2addr p0, v2

    .line 43
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 11

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Line;->x:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/DisplayItem$Line;->y:D

    .line 4
    .line 5
    iget-wide v4, p0, Lio/ratex/DisplayItem$Line;->width:D

    .line 6
    .line 7
    iget-wide v6, p0, Lio/ratex/DisplayItem$Line;->thickness:D

    .line 8
    .line 9
    iget-object v8, p0, Lio/ratex/DisplayItem$Line;->color:Lio/ratex/RaTeXColor;

    .line 10
    .line 11
    iget-boolean p0, p0, Lio/ratex/DisplayItem$Line;->dashed:Z

    .line 12
    .line 13
    const-string v9, "Line(x="

    .line 14
    .line 15
    const-string v10, ", y="

    .line 16
    .line 17
    invoke-static {v0, v1, v9, v10}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string v1, ", width="

    .line 25
    .line 26
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string v1, ", thickness="

    .line 33
    .line 34
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v0, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string v1, ", color="

    .line 41
    .line 42
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string v1, ", dashed="

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string p0, ")"

    .line 57
    .line 58
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0
.end method
