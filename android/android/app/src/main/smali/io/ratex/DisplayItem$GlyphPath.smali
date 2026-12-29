.class public final Lio/ratex/DisplayItem$GlyphPath;
.super Lio/ratex/DisplayItem;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "GlyphPath"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/DisplayItem$GlyphPath$$serializer;,
        Lio/ratex/DisplayItem$GlyphPath$Companion;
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

.field public static final Companion:Lio/ratex/DisplayItem$GlyphPath$Companion;


# instance fields
.field private final charCode:I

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

.field private final font:Ljava/lang/String;

.field private final scale:D

.field private final x:D

.field private final y:D


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$GlyphPath$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/DisplayItem$GlyphPath$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/DisplayItem$GlyphPath;->Companion:Lio/ratex/DisplayItem$GlyphPath$Companion;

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
    const/4 v2, 0x7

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
    const/4 v3, 0x3

    .line 33
    aput-object v1, v2, v3

    .line 34
    .line 35
    const/4 v3, 0x4

    .line 36
    aput-object v1, v2, v3

    .line 37
    .line 38
    const/4 v3, 0x5

    .line 39
    aput-object v0, v2, v3

    .line 40
    .line 41
    const/4 v0, 0x6

    .line 42
    aput-object v1, v2, v0

    .line 43
    .line 44
    sput-object v2, Lio/ratex/DisplayItem$GlyphPath;->$childSerializers:[Lrj1;

    .line 45
    .line 46
    return-void
.end method

.method public constructor <init>(DDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDD",
            "Ljava/lang/String;",
            "I",
            "Ljava/util/List<",
            "+",
            "Lio/ratex/PathCommand;",
            ">;",
            "Lio/ratex/RaTeXColor;",
            ")V"
        }
    .end annotation

    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 47
    invoke-direct {p0, v0}, Lio/ratex/DisplayItem;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 48
    iput-wide p1, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

    .line 49
    iput-wide p3, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

    .line 50
    iput-wide p5, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

    .line 51
    iput-object p7, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 52
    iput p8, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 53
    iput-object p9, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 54
    iput-object p10, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    return-void
.end method

.method public synthetic constructor <init>(DDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 12

    and-int/lit8 v0, p11, 0x20

    if-eqz v0, :cond_0

    .line 45
    sget-object v0, Lvk0;->W:Lvk0;

    move-object v10, v0

    :goto_0
    move-object v1, p0

    move-wide v2, p1

    move-wide v4, p3

    move-wide/from16 v6, p5

    move-object/from16 v8, p7

    move/from16 v9, p8

    move-object/from16 v11, p10

    goto :goto_1

    :cond_0
    move-object/from16 v10, p9

    goto :goto_0

    .line 46
    :goto_1
    invoke-direct/range {v1 .. v11}, Lio/ratex/DisplayItem$GlyphPath;-><init>(DDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;)V

    return-void
.end method

.method public synthetic constructor <init>(IDDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;Lek2;)V
    .locals 2

    .line 1
    and-int/lit8 v0, p1, 0x5f

    .line 2
    .line 3
    const/16 v1, 0x5f

    .line 4
    .line 5
    if-ne v1, v0, :cond_1

    .line 6
    .line 7
    invoke-direct {p0, p1, p12}, Lio/ratex/DisplayItem;-><init>(ILek2;)V

    .line 8
    .line 9
    .line 10
    iput-wide p2, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

    .line 11
    .line 12
    iput-wide p4, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

    .line 13
    .line 14
    iput-wide p6, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

    .line 15
    .line 16
    iput-object p8, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 17
    .line 18
    iput p9, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 19
    .line 20
    and-int/lit8 p1, p1, 0x20

    .line 21
    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    sget-object p1, Lvk0;->W:Lvk0;

    .line 25
    .line 26
    iput-object p1, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    iput-object p10, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 30
    .line 31
    :goto_0
    iput-object p11, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    sget-object p0, Lio/ratex/DisplayItem$GlyphPath$$serializer;->INSTANCE:Lio/ratex/DisplayItem$GlyphPath$$serializer;

    .line 35
    .line 36
    invoke-virtual {p0}, Lio/ratex/DisplayItem$GlyphPath$$serializer;->getDescriptor()Lak2;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-static {p1, v1, p0}, Lhv3;->c(IILak2;)V

    .line 41
    .line 42
    .line 43
    const/4 p0, 0x0

    .line 44
    throw p0
.end method

.method public static final synthetic access$get$childSerializers$cp()[Lrj1;
    .locals 1

    .line 1
    sget-object v0, Lio/ratex/DisplayItem$GlyphPath;->$childSerializers:[Lrj1;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic copy$default(Lio/ratex/DisplayItem$GlyphPath;DDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;ILjava/lang/Object;)Lio/ratex/DisplayItem$GlyphPath;
    .locals 11

    .line 1
    and-int/lit8 v0, p11, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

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
    iget-wide p3, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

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
    iget-wide p1, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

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
    iget-object p1, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 30
    .line 31
    move-object v7, p1

    .line 32
    goto :goto_1

    .line 33
    :cond_3
    move-object/from16 v7, p7

    .line 34
    .line 35
    :goto_1
    and-int/lit8 p1, p11, 0x10

    .line 36
    .line 37
    if-eqz p1, :cond_4

    .line 38
    .line 39
    iget p1, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 40
    .line 41
    move v8, p1

    .line 42
    goto :goto_2

    .line 43
    :cond_4
    move/from16 v8, p8

    .line 44
    .line 45
    :goto_2
    and-int/lit8 p1, p11, 0x20

    .line 46
    .line 47
    if-eqz p1, :cond_5

    .line 48
    .line 49
    iget-object p1, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 50
    .line 51
    move-object v9, p1

    .line 52
    goto :goto_3

    .line 53
    :cond_5
    move-object/from16 v9, p9

    .line 54
    .line 55
    :goto_3
    and-int/lit8 p1, p11, 0x40

    .line 56
    .line 57
    if-eqz p1, :cond_6

    .line 58
    .line 59
    iget-object p1, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    .line 60
    .line 61
    move-object v10, p1

    .line 62
    :goto_4
    move-object v0, p0

    .line 63
    goto :goto_5

    .line 64
    :cond_6
    move-object/from16 v10, p10

    .line 65
    .line 66
    goto :goto_4

    .line 67
    :goto_5
    invoke-virtual/range {v0 .. v10}, Lio/ratex/DisplayItem$GlyphPath;->copy(DDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;)Lio/ratex/DisplayItem$GlyphPath;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    return-object p0
.end method

.method public static synthetic getCharCode$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/DisplayItem$GlyphPath;Lr40;Lak2;)V
    .locals 2

    .line 1
    invoke-static {p0, p1, p2}, Lio/ratex/DisplayItem;->write$Self(Lio/ratex/DisplayItem;Lr40;Lak2;)V

    .line 2
    .line 3
    .line 4
    sget-object p2, Lio/ratex/DisplayItem$GlyphPath;->$childSerializers:[Lrj1;

    .line 5
    .line 6
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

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
    invoke-interface {p1}, Lr40;->b()V

    .line 15
    .line 16
    .line 17
    invoke-interface {p1}, Lr40;->e()V

    .line 18
    .line 19
    .line 20
    invoke-interface {p1}, Lr40;->c()V

    .line 21
    .line 22
    .line 23
    invoke-interface {p1}, Lr40;->g()Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-nez v0, :cond_0

    .line 28
    .line 29
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 30
    .line 31
    sget-object v0, Lvk0;->W:Lvk0;

    .line 32
    .line 33
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    if-nez p0, :cond_1

    .line 38
    .line 39
    :cond_0
    const/4 p0, 0x5

    .line 40
    aget-object p0, p2, p0

    .line 41
    .line 42
    invoke-interface {p1}, Lr40;->a()V

    .line 43
    .line 44
    .line 45
    :cond_1
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 46
    .line 47
    invoke-interface {p1}, Lr40;->a()V

    .line 48
    .line 49
    .line 50
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 2
    .line 3
    return p0
.end method

.method public final component6()Ljava/util/List;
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
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(DDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;)Lio/ratex/DisplayItem$GlyphPath;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DDD",
            "Ljava/lang/String;",
            "I",
            "Ljava/util/List<",
            "+",
            "Lio/ratex/PathCommand;",
            ">;",
            "Lio/ratex/RaTeXColor;",
            ")",
            "Lio/ratex/DisplayItem$GlyphPath;"
        }
    .end annotation

    .line 1
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lio/ratex/DisplayItem$GlyphPath;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p10}, Lio/ratex/DisplayItem$GlyphPath;-><init>(DDDLjava/lang/String;ILjava/util/List;Lio/ratex/RaTeXColor;)V

    .line 13
    .line 14
    .line 15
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
    instance-of v1, p1, Lio/ratex/DisplayItem$GlyphPath;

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
    check-cast p1, Lio/ratex/DisplayItem$GlyphPath;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/DisplayItem$GlyphPath;->x:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

    .line 25
    .line 26
    iget-wide v5, p1, Lio/ratex/DisplayItem$GlyphPath;->y:D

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
    iget-wide v3, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

    .line 36
    .line 37
    iget-wide v5, p1, Lio/ratex/DisplayItem$GlyphPath;->scale:D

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
    iget-object v1, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 47
    .line 48
    iget-object v3, p1, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget v1, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 58
    .line 59
    iget v3, p1, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 60
    .line 61
    if-eq v1, v3, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    iget-object v1, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 65
    .line 66
    iget-object v3, p1, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 67
    .line 68
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-nez v1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    .line 76
    .line 77
    iget-object p1, p1, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    .line 78
    .line 79
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    if-nez p0, :cond_8

    .line 84
    .line 85
    return v2

    .line 86
    :cond_8
    return v0
.end method

.method public final getCharCode()I
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 2
    .line 3
    return p0
.end method

.method public final getColor()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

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
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFont()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getScale()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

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
    iget-wide v2, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 29
    .line 30
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Lc70;->d(IILjava/util/List;)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    .line 41
    .line 42
    invoke-virtual {p0}, Lio/ratex/RaTeXColor;->hashCode()I

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    add-int/2addr p0, v0

    .line 47
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 11

    .line 1
    iget-wide v0, p0, Lio/ratex/DisplayItem$GlyphPath;->x:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/DisplayItem$GlyphPath;->y:D

    .line 4
    .line 5
    iget-wide v4, p0, Lio/ratex/DisplayItem$GlyphPath;->scale:D

    .line 6
    .line 7
    iget-object v6, p0, Lio/ratex/DisplayItem$GlyphPath;->font:Ljava/lang/String;

    .line 8
    .line 9
    iget v7, p0, Lio/ratex/DisplayItem$GlyphPath;->charCode:I

    .line 10
    .line 11
    iget-object v8, p0, Lio/ratex/DisplayItem$GlyphPath;->commands:Ljava/util/List;

    .line 12
    .line 13
    iget-object p0, p0, Lio/ratex/DisplayItem$GlyphPath;->color:Lio/ratex/RaTeXColor;

    .line 14
    .line 15
    const-string v9, "GlyphPath(x="

    .line 16
    .line 17
    const-string v10, ", y="

    .line 18
    .line 19
    invoke-static {v0, v1, v9, v10}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string v1, ", scale="

    .line 27
    .line 28
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v1, ", font="

    .line 35
    .line 36
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v1, ", charCode="

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    const-string v1, ", commands="

    .line 51
    .line 52
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    const-string v1, ", color="

    .line 59
    .line 60
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    const-string p0, ")"

    .line 67
    .line 68
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    return-object p0
.end method
