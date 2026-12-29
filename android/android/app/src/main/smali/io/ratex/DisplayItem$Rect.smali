.class public final Lio/ratex/DisplayItem$Rect;
.super Lio/ratex/DisplayItem;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Rect"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/DisplayItem$Rect$$serializer;,
        Lio/ratex/DisplayItem$Rect$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lio/ratex/DisplayItem$Rect$Companion;


# instance fields
.field private final color:Lio/ratex/RaTeXColor;

.field private final height:D

.field private final width:D

.field private final x:D

.field private final y:D


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$Rect$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/DisplayItem$Rect$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/DisplayItem$Rect;->Companion:Lio/ratex/DisplayItem$Rect$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(DDDDLio/ratex/RaTeXColor;)V
    .locals 1

    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 32
    invoke-direct {p0, v0}, Lio/ratex/DisplayItem;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 33
    iput-wide p1, p0, Lio/ratex/DisplayItem$Rect;->x:D

    .line 34
    iput-wide p3, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 35
    iput-wide p5, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 36
    iput-wide p7, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 37
    iput-object p9, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    return-void
.end method

.method public synthetic constructor <init>(IDDDDLio/ratex/RaTeXColor;Lek2;)V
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
    invoke-direct {p0, p1, p11}, Lio/ratex/DisplayItem;-><init>(ILek2;)V

    .line 8
    .line 9
    .line 10
    iput-wide p2, p0, Lio/ratex/DisplayItem$Rect;->x:D

    .line 11
    .line 12
    iput-wide p4, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 13
    .line 14
    iput-wide p6, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 15
    .line 16
    iput-wide p8, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 17
    .line 18
    iput-object p10, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    sget-object p0, Lio/ratex/DisplayItem$Rect$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Rect$$serializer;

    .line 22
    .line 23
    invoke-virtual {p0}, Lio/ratex/DisplayItem$Rect$$serializer;->getDescriptor()Lak2;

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

.method public static synthetic copy$default(Lio/ratex/DisplayItem$Rect;DDDDLio/ratex/RaTeXColor;ILjava/lang/Object;)Lio/ratex/DisplayItem$Rect;
    .locals 10

    .line 1
    and-int/lit8 v0, p10, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/DisplayItem$Rect;->x:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p10, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-wide p3, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 13
    .line 14
    :cond_1
    move-wide v3, p3

    .line 15
    and-int/lit8 p1, p10, 0x4

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-wide p1, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 20
    .line 21
    move-wide v5, p1

    .line 22
    goto :goto_0

    .line 23
    :cond_2
    move-wide v5, p5

    .line 24
    :goto_0
    and-int/lit8 p1, p10, 0x8

    .line 25
    .line 26
    if-eqz p1, :cond_3

    .line 27
    .line 28
    iget-wide p1, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 29
    .line 30
    move-wide v7, p1

    .line 31
    goto :goto_1

    .line 32
    :cond_3
    move-wide/from16 v7, p7

    .line 33
    .line 34
    :goto_1
    and-int/lit8 p1, p10, 0x10

    .line 35
    .line 36
    if-eqz p1, :cond_4

    .line 37
    .line 38
    iget-object p1, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    .line 39
    .line 40
    move-object v9, p1

    .line 41
    :goto_2
    move-object v0, p0

    .line 42
    goto :goto_3

    .line 43
    :cond_4
    move-object/from16 v9, p9

    .line 44
    .line 45
    goto :goto_2

    .line 46
    :goto_3
    invoke-virtual/range {v0 .. v9}, Lio/ratex/DisplayItem$Rect;->copy(DDDDLio/ratex/RaTeXColor;)Lio/ratex/DisplayItem$Rect;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/DisplayItem$Rect;Lr40;Lak2;)V
    .locals 2

    .line 1
    invoke-static {p0, p1, p2}, Lio/ratex/DisplayItem;->write$Self(Lio/ratex/DisplayItem;Lr40;Lak2;)V

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->x:D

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
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 19
    .line 20
    invoke-interface {p1}, Lr40;->a()V

    .line 21
    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(DDDDLio/ratex/RaTeXColor;)Lio/ratex/DisplayItem$Rect;
    .locals 0

    .line 1
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lio/ratex/DisplayItem$Rect;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p9}, Lio/ratex/DisplayItem$Rect;-><init>(DDDDLio/ratex/RaTeXColor;)V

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
    instance-of v1, p1, Lio/ratex/DisplayItem$Rect;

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
    check-cast p1, Lio/ratex/DisplayItem$Rect;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/DisplayItem$Rect;->x:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/DisplayItem$Rect;->x:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 25
    .line 26
    iget-wide v5, p1, Lio/ratex/DisplayItem$Rect;->y:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 36
    .line 37
    iget-wide v5, p1, Lio/ratex/DisplayItem$Rect;->width:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 47
    .line 48
    iget-wide v5, p1, Lio/ratex/DisplayItem$Rect;->height:D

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
    iget-object p0, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    .line 58
    .line 59
    iget-object p1, p1, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    .line 60
    .line 61
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    if-nez p0, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    return v0
.end method

.method public final getColor()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeight()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getWidth()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->x:D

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
    iget-wide v2, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object p0, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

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
    .locals 10

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$Rect;->x:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/DisplayItem$Rect;->y:D

    .line 4
    .line 5
    iget-wide v4, p0, Lio/ratex/DisplayItem$Rect;->width:D

    .line 6
    .line 7
    iget-wide v6, p0, Lio/ratex/DisplayItem$Rect;->height:D

    .line 8
    .line 9
    iget-object p0, p0, Lio/ratex/DisplayItem$Rect;->color:Lio/ratex/RaTeXColor;

    .line 10
    .line 11
    const-string v8, "Rect(x="

    .line 12
    .line 13
    const-string v9, ", y="

    .line 14
    .line 15
    invoke-static {v0, v1, v8, v9}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string v1, ", width="

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v1, ", height="

    .line 31
    .line 32
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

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
