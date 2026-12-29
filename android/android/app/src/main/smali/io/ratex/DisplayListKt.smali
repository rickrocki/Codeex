.class public final Lio/ratex/DisplayListKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final ratexJson:Lrh1;


# direct methods
.method static constructor <clinit>()V
    .locals 11

    .line 1
    sget-object v0, Lio/ratex/DisplayListKt$ratexJson$1;->INSTANCE:Lio/ratex/DisplayListKt$ratexJson$1;

    .line 2
    .line 3
    sget-object v1, Lrh1;->d:Lqh1;

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    new-instance v2, Lwh1;

    .line 12
    .line 13
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iget-object v3, v1, Lrh1;->a:Lr7;

    .line 17
    .line 18
    iget-boolean v6, v3, Lr7;->e:Z

    .line 19
    .line 20
    iget-boolean v4, v3, Lr7;->d:Z

    .line 21
    .line 22
    iput-boolean v4, v2, Lwh1;->a:Z

    .line 23
    .line 24
    iget-object v4, v3, Lr7;->g:Ljava/lang/Object;

    .line 25
    .line 26
    move-object v7, v4

    .line 27
    check-cast v7, Ljava/lang/String;

    .line 28
    .line 29
    iget-object v4, v3, Lr7;->b:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast v4, Ljava/lang/String;

    .line 32
    .line 33
    iput-object v4, v2, Lwh1;->b:Ljava/lang/String;

    .line 34
    .line 35
    iget-object v4, v3, Lr7;->c:Ljava/lang/Enum;

    .line 36
    .line 37
    move-object v10, v4

    .line 38
    check-cast v10, Lg10;

    .line 39
    .line 40
    iget-boolean v9, v3, Lr7;->f:Z

    .line 41
    .line 42
    iget-object v1, v1, Lrh1;->b:Lhw1;

    .line 43
    .line 44
    invoke-interface {v0, v2}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    const-string v0, "    "

    .line 48
    .line 49
    invoke-virtual {v7, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    if-eqz v0, :cond_0

    .line 54
    .line 55
    new-instance v4, Lr7;

    .line 56
    .line 57
    iget-boolean v5, v2, Lwh1;->a:Z

    .line 58
    .line 59
    iget-object v8, v2, Lwh1;->b:Ljava/lang/String;

    .line 60
    .line 61
    invoke-direct/range {v4 .. v10}, Lr7;-><init>(ZZLjava/lang/String;Ljava/lang/String;ZLg10;)V

    .line 62
    .line 63
    .line 64
    new-instance v0, Loi1;

    .line 65
    .line 66
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 67
    .line 68
    .line 69
    invoke-direct {v0, v4, v1}, Lrh1;-><init>(Lr7;Lhw1;)V

    .line 70
    .line 71
    .line 72
    sput-object v0, Lio/ratex/DisplayListKt;->ratexJson:Lrh1;

    .line 73
    .line 74
    return-void

    .line 75
    :cond_0
    const-string v0, "Indent should not be specified when default printing mode is used"

    .line 76
    .line 77
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    return-void
.end method

.method public static final getRatexJson()Lrh1;
    .locals 1

    .line 1
    sget-object v0, Lio/ratex/DisplayListKt;->ratexJson:Lrh1;

    .line 2
    .line 3
    return-object v0
.end method
