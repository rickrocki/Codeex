.class public final Lio/ratex/DisplayItem$Line$$serializer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lj01;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem$Line;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "$serializer"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lj01;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lio/ratex/DisplayItem$Line$$serializer;

.field private static final synthetic descriptor:Lf32;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$Line$$serializer;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/DisplayItem$Line$$serializer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/DisplayItem$Line$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Line$$serializer;

    .line 7
    .line 8
    new-instance v1, Lf32;

    .line 9
    .line 10
    const-string v2, "Line"

    .line 11
    .line 12
    const/4 v3, 0x6

    .line 13
    invoke-direct {v1, v2, v0, v3}, Lf32;-><init>(Ljava/lang/String;Lj01;I)V

    .line 14
    .line 15
    .line 16
    const-string v0, "x"

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 20
    .line 21
    .line 22
    const-string v0, "y"

    .line 23
    .line 24
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 25
    .line 26
    .line 27
    const-string v0, "width"

    .line 28
    .line 29
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 30
    .line 31
    .line 32
    const-string v0, "thickness"

    .line 33
    .line 34
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 35
    .line 36
    .line 37
    const-string v0, "color"

    .line 38
    .line 39
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 40
    .line 41
    .line 42
    const-string v0, "dashed"

    .line 43
    .line 44
    const/4 v2, 0x1

    .line 45
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 46
    .line 47
    .line 48
    sput-object v1, Lio/ratex/DisplayItem$Line$$serializer;->descriptor:Lf32;

    .line 49
    .line 50
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public childSerializers()[Lrj1;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()[",
            "Lrj1;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x6

    .line 2
    new-array p0, p0, [Lrj1;

    .line 3
    .line 4
    sget-object v0, Leh0;->a:Leh0;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    aput-object v0, p0, v1

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    aput-object v0, p0, v1

    .line 11
    .line 12
    const/4 v1, 0x2

    .line 13
    aput-object v0, p0, v1

    .line 14
    .line 15
    const/4 v1, 0x3

    .line 16
    aput-object v0, p0, v1

    .line 17
    .line 18
    sget-object v0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 19
    .line 20
    const/4 v1, 0x4

    .line 21
    aput-object v0, p0, v1

    .line 22
    .line 23
    sget-object v0, Lyj;->a:Lyj;

    .line 24
    .line 25
    const/4 v1, 0x5

    .line 26
    aput-object v0, p0, v1

    .line 27
    .line 28
    return-object p0
.end method

.method public deserialize(Leb0;)Lio/ratex/DisplayItem$Line;
    .locals 20

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p0 .. p0}, Lio/ratex/DisplayItem$Line$$serializer;->getDescriptor()Lak2;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    move-object/from16 v1, p1

    .line 9
    .line 10
    invoke-interface {v1, v0}, Leb0;->r(Lak2;)Lq40;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    const/4 v2, 0x1

    .line 15
    const/4 v3, 0x0

    .line 16
    const-wide/16 v4, 0x0

    .line 17
    .line 18
    const/4 v6, 0x0

    .line 19
    move v8, v3

    .line 20
    move/from16 v18, v8

    .line 21
    .line 22
    move-wide v9, v4

    .line 23
    move-wide v11, v9

    .line 24
    move-wide v13, v11

    .line 25
    move-wide v15, v13

    .line 26
    move v4, v2

    .line 27
    :goto_0
    if-eqz v4, :cond_0

    .line 28
    .line 29
    invoke-interface {v1, v0}, Lq40;->e(Lak2;)I

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    packed-switch v5, :pswitch_data_0

    .line 34
    .line 35
    .line 36
    new-instance v0, Lni1;

    .line 37
    .line 38
    invoke-direct {v0, v5}, Lni1;-><init>(I)V

    .line 39
    .line 40
    .line 41
    throw v0

    .line 42
    :pswitch_0
    const/4 v5, 0x5

    .line 43
    invoke-interface {v1, v0, v5}, Lq40;->v(Lak2;I)Z

    .line 44
    .line 45
    .line 46
    move-result v18

    .line 47
    or-int/lit8 v8, v8, 0x20

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :pswitch_1
    sget-object v5, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 51
    .line 52
    const/4 v7, 0x4

    .line 53
    invoke-interface {v1, v0, v7, v5, v6}, Lq40;->o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v5

    .line 57
    move-object v6, v5

    .line 58
    check-cast v6, Lio/ratex/RaTeXColor;

    .line 59
    .line 60
    or-int/lit8 v8, v8, 0x10

    .line 61
    .line 62
    goto :goto_0

    .line 63
    :pswitch_2
    const/4 v5, 0x3

    .line 64
    invoke-interface {v1, v0, v5}, Lq40;->x(Lak2;I)D

    .line 65
    .line 66
    .line 67
    move-result-wide v15

    .line 68
    or-int/lit8 v8, v8, 0x8

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :pswitch_3
    const/4 v5, 0x2

    .line 72
    invoke-interface {v1, v0, v5}, Lq40;->x(Lak2;I)D

    .line 73
    .line 74
    .line 75
    move-result-wide v13

    .line 76
    or-int/lit8 v8, v8, 0x4

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :pswitch_4
    invoke-interface {v1, v0, v2}, Lq40;->x(Lak2;I)D

    .line 80
    .line 81
    .line 82
    move-result-wide v11

    .line 83
    or-int/lit8 v8, v8, 0x2

    .line 84
    .line 85
    goto :goto_0

    .line 86
    :pswitch_5
    invoke-interface {v1, v0, v3}, Lq40;->x(Lak2;I)D

    .line 87
    .line 88
    .line 89
    move-result-wide v9

    .line 90
    or-int/lit8 v8, v8, 0x1

    .line 91
    .line 92
    goto :goto_0

    .line 93
    :pswitch_6
    move v4, v3

    .line 94
    goto :goto_0

    .line 95
    :cond_0
    invoke-interface {v1, v0}, Lq40;->l(Lak2;)V

    .line 96
    .line 97
    .line 98
    new-instance v7, Lio/ratex/DisplayItem$Line;

    .line 99
    .line 100
    const/16 v19, 0x0

    .line 101
    .line 102
    move-object/from16 v17, v6

    .line 103
    .line 104
    invoke-direct/range {v7 .. v19}, Lio/ratex/DisplayItem$Line;-><init>(IDDDDLio/ratex/RaTeXColor;ZLek2;)V

    .line 105
    .line 106
    .line 107
    return-object v7

    .line 108
    nop

    .line 109
    :pswitch_data_0
    .packed-switch -0x1
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public bridge synthetic deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 109
    invoke-virtual {p0, p1}, Lio/ratex/DisplayItem$Line$$serializer;->deserialize(Leb0;)Lio/ratex/DisplayItem$Line;

    move-result-object p0

    return-object p0
.end method

.method public getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lio/ratex/DisplayItem$Line$$serializer;->descriptor:Lf32;

    .line 2
    .line 3
    return-object p0
.end method

.method public serialize(Lil0;Lio/ratex/DisplayItem$Line;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lio/ratex/DisplayItem$Line$$serializer;->getDescriptor()Lak2;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p1}, Lil0;->a()Lr40;

    .line 12
    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    invoke-static {p2, p1, p0}, Lio/ratex/DisplayItem$Line;->write$Self$ratex_android_release(Lio/ratex/DisplayItem$Line;Lr40;Lak2;)V

    .line 16
    .line 17
    .line 18
    throw p1
.end method

.method public bridge synthetic serialize(Lil0;Ljava/lang/Object;)V
    .locals 0

    .line 19
    check-cast p2, Lio/ratex/DisplayItem$Line;

    invoke-virtual {p0, p1, p2}, Lio/ratex/DisplayItem$Line$$serializer;->serialize(Lil0;Lio/ratex/DisplayItem$Line;)V

    return-void
.end method

.method public typeParametersSerializers()[Lrj1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()[",
            "Lrj1;"
        }
    .end annotation

    .line 1
    sget-object p0, Ldi3;->a:[Lrj1;

    .line 2
    .line 3
    return-object p0
.end method
