.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Record"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;


# instance fields
.field private final dmId:J

.field private final errorCode:Ljava/lang/String;

.field private final errorMessage:Ljava/lang/String;

.field private final id:Ljava/lang/String;

.field private final path:Ljava/lang/String;

.field private final state:Ljava/lang/String;

.field private final total:J

.field private final url:Ljava/lang/String;

.field private final written:J


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 58
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 59
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 60
    iput-object p3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 61
    iput-wide p4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 62
    iput-object p6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 63
    iput-wide p7, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 64
    iput-wide p9, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 65
    iput-object p11, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 66
    iput-object p12, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 16

    .line 1
    move/from16 v0, p13

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x20

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    const-wide/16 v1, 0x0

    .line 8
    .line 9
    move-wide v10, v1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move-wide/from16 v10, p7

    .line 12
    .line 13
    :goto_0
    and-int/lit8 v1, v0, 0x40

    .line 14
    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    const-wide/16 v1, -0x1

    .line 18
    .line 19
    move-wide v12, v1

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    move-wide/from16 v12, p9

    .line 22
    .line 23
    :goto_1
    and-int/lit16 v1, v0, 0x80

    .line 24
    .line 25
    const/4 v2, 0x0

    .line 26
    if-eqz v1, :cond_2

    .line 27
    .line 28
    move-object v14, v2

    .line 29
    goto :goto_2

    .line 30
    :cond_2
    move-object/from16 v14, p11

    .line 31
    .line 32
    :goto_2
    and-int/lit16 v0, v0, 0x100

    .line 33
    .line 34
    if-eqz v0, :cond_3

    .line 35
    .line 36
    move-object v15, v2

    .line 37
    :goto_3
    move-object/from16 v3, p0

    .line 38
    .line 39
    move-object/from16 v4, p1

    .line 40
    .line 41
    move-object/from16 v5, p2

    .line 42
    .line 43
    move-object/from16 v6, p3

    .line 44
    .line 45
    move-wide/from16 v7, p4

    .line 46
    .line 47
    move-object/from16 v9, p6

    .line 48
    .line 49
    goto :goto_4

    .line 50
    :cond_3
    move-object/from16 v15, p12

    .line 51
    .line 52
    goto :goto_3

    .line 53
    :goto_4
    invoke-direct/range {v3 .. v15}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-void
.end method

.method public static synthetic a(Ljava/lang/String;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->encode$lambda$0(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;
    .locals 0

    .line 1
    and-int/lit8 p14, p13, 0x1

    .line 2
    .line 3
    if-eqz p14, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p14, p13, 0x2

    .line 8
    .line 9
    if-eqz p14, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p14, p13, 0x4

    .line 14
    .line 15
    if-eqz p14, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p14, p13, 0x8

    .line 20
    .line 21
    if-eqz p14, :cond_3

    .line 22
    .line 23
    iget-wide p4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p14, p13, 0x10

    .line 26
    .line 27
    if-eqz p14, :cond_4

    .line 28
    .line 29
    iget-object p6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p14, p13, 0x20

    .line 32
    .line 33
    if-eqz p14, :cond_5

    .line 34
    .line 35
    iget-wide p7, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p14, p13, 0x40

    .line 38
    .line 39
    if-eqz p14, :cond_6

    .line 40
    .line 41
    iget-wide p9, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p14, p13, 0x80

    .line 44
    .line 45
    if-eqz p14, :cond_7

    .line 46
    .line 47
    iget-object p11, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 48
    .line 49
    :cond_7
    and-int/lit16 p13, p13, 0x100

    .line 50
    .line 51
    if-eqz p13, :cond_8

    .line 52
    .line 53
    iget-object p12, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 54
    .line 55
    :cond_8
    move-object p13, p11

    .line 56
    move-object p14, p12

    .line 57
    move-wide p11, p9

    .line 58
    move-wide p9, p7

    .line 59
    move-object p8, p6

    .line 60
    move-wide p6, p4

    .line 61
    move-object p4, p2

    .line 62
    move-object p5, p3

    .line 63
    move-object p2, p0

    .line 64
    move-object p3, p1

    .line 65
    invoke-virtual/range {p2 .. p14}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    return-object p0
.end method

.method private static final encode$lambda$0(Ljava/lang/String;)Ljava/lang/CharSequence;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 v0, 0xa

    .line 5
    .line 6
    const/16 v1, 0x20

    .line 7
    .line 8
    invoke-virtual {p0, v0, v1}, Ljava/lang/String;->replace(CC)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    const/16 v0, 0xd

    .line 16
    .line 17
    invoke-virtual {p0, v0, v1}, Ljava/lang/String;->replace(CC)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component7()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component8()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 14
    .line 15
    invoke-direct/range {p0 .. p12}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-object p0
.end method

.method public final encode()Ljava/lang/String;
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 4
    .line 5
    iget-wide v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 6
    .line 7
    invoke-static {v2, v3}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    iget-object v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 12
    .line 13
    iget-wide v4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 14
    .line 15
    invoke-static {v4, v5}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v4

    .line 19
    iget-wide v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 20
    .line 21
    invoke-static {v5, v6}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v5

    .line 25
    iget-object v6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 26
    .line 27
    const-string v7, ""

    .line 28
    .line 29
    if-nez v6, :cond_0

    .line 30
    .line 31
    move-object v6, v7

    .line 32
    :cond_0
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 33
    .line 34
    if-eqz p0, :cond_1

    .line 35
    .line 36
    move-object v7, p0

    .line 37
    :cond_1
    filled-new-array/range {v0 .. v7}, [Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    new-instance v4, Lcf1;

    .line 46
    .line 47
    const/16 p0, 0x1a

    .line 48
    .line 49
    invoke-direct {v4, p0}, Lcf1;-><init>(B)V

    .line 50
    .line 51
    .line 52
    const/16 v5, 0x1e

    .line 53
    .line 54
    const-string v1, "\n"

    .line 55
    .line 56
    const/4 v2, 0x0

    .line 57
    const/4 v3, 0x0

    .line 58
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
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
    instance-of v1, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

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
    check-cast p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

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
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 47
    .line 48
    iget-wide v5, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 49
    .line 50
    cmp-long v1, v3, v5

    .line 51
    .line 52
    if-eqz v1, :cond_5

    .line 53
    .line 54
    return v2

    .line 55
    :cond_5
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 56
    .line 57
    iget-object v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 58
    .line 59
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result v1

    .line 63
    if-nez v1, :cond_6

    .line 64
    .line 65
    return v2

    .line 66
    :cond_6
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 67
    .line 68
    iget-wide v5, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 69
    .line 70
    cmp-long v1, v3, v5

    .line 71
    .line 72
    if-eqz v1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 76
    .line 77
    iget-wide v5, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 78
    .line 79
    cmp-long v1, v3, v5

    .line 80
    .line 81
    if-eqz v1, :cond_8

    .line 82
    .line 83
    return v2

    .line 84
    :cond_8
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 85
    .line 86
    iget-object v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 87
    .line 88
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    move-result v1

    .line 92
    if-nez v1, :cond_9

    .line 93
    .line 94
    return v2

    .line 95
    :cond_9
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 96
    .line 97
    iget-object p1, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 98
    .line 99
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result p0

    .line 103
    if-nez p0, :cond_a

    .line 104
    .line 105
    return v2

    .line 106
    :cond_a
    return v0
.end method

.method public final getDmId()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getErrorCode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getErrorMessage()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFinished()Z
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "completed"

    .line 4
    .line 5
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 12
    .line 13
    const-string v0, "failed"

    .line 14
    .line 15
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    const/4 p0, 0x0

    .line 22
    return p0

    .line 23
    :cond_0
    const/4 p0, 0x1

    .line 24
    return p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getState()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTotal()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWritten()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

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
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-wide v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 35
    .line 36
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-wide v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 41
    .line 42
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 47
    .line 48
    const/4 v3, 0x0

    .line 49
    if-nez v2, :cond_0

    .line 50
    .line 51
    move v2, v3

    .line 52
    goto :goto_0

    .line 53
    :cond_0
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    :goto_0
    add-int/2addr v0, v2

    .line 58
    mul-int/2addr v0, v1

    .line 59
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 60
    .line 61
    if-eqz p0, :cond_1

    .line 62
    .line 63
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 64
    .line 65
    .line 66
    move-result v3

    .line 67
    :cond_1
    add-int/2addr v0, v3

    .line 68
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 14

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->id:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->url:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->path:Ljava/lang/String;

    .line 6
    .line 7
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->dmId:J

    .line 8
    .line 9
    iget-object v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->state:Ljava/lang/String;

    .line 10
    .line 11
    iget-wide v6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->written:J

    .line 12
    .line 13
    iget-wide v8, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->total:J

    .line 14
    .line 15
    iget-object v10, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorCode:Ljava/lang/String;

    .line 16
    .line 17
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->errorMessage:Ljava/lang/String;

    .line 18
    .line 19
    const-string v11, ", url="

    .line 20
    .line 21
    const-string v12, ", path="

    .line 22
    .line 23
    const-string v13, "Record(id="

    .line 24
    .line 25
    invoke-static {v13, v0, v11, v1, v12}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string v1, ", dmId="

    .line 33
    .line 34
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v0, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string v1, ", state="

    .line 41
    .line 42
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string v1, ", written="

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v0, v6, v7}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string v1, ", total="

    .line 57
    .line 58
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    const-string v1, ", errorCode="

    .line 65
    .line 66
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    const-string v1, ", errorMessage="

    .line 73
    .line 74
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    const-string p0, ")"

    .line 81
    .line 82
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    return-object p0
.end method
