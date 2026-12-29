.class public final Ltp3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldx1;


# static fields
.field public static final a:Ltp3;

.field public static final b:Lcr0;

.field public static final c:Lcr0;

.field public static final d:Lcr0;

.field public static final e:Lcr0;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Ltp3;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Ltp3;->a:Ltp3;

    .line 7
    .line 8
    new-instance v0, Lgh3;

    .line 9
    .line 10
    const/4 v1, 0x1

    .line 11
    invoke-direct {v0, v1}, Lgh3;-><init>(I)V

    .line 12
    .line 13
    .line 14
    const-class v1, Lrh3;

    .line 15
    .line 16
    invoke-static {v1, v0}, Les2;->o(Ljava/lang/Class;Lgh3;)Ljava/util/HashMap;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    new-instance v2, Lcr0;

    .line 21
    .line 22
    invoke-static {v0}, Les2;->p(Ljava/util/HashMap;)Ljava/util/Map;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    const-string v3, "modelInfo"

    .line 27
    .line 28
    invoke-direct {v2, v3, v0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 29
    .line 30
    .line 31
    sput-object v2, Ltp3;->b:Lcr0;

    .line 32
    .line 33
    new-instance v0, Lgh3;

    .line 34
    .line 35
    const/4 v2, 0x2

    .line 36
    invoke-direct {v0, v2}, Lgh3;-><init>(I)V

    .line 37
    .line 38
    .line 39
    invoke-static {v1, v0}, Les2;->o(Ljava/lang/Class;Lgh3;)Ljava/util/HashMap;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    new-instance v2, Lcr0;

    .line 44
    .line 45
    invoke-static {v0}, Les2;->p(Ljava/util/HashMap;)Ljava/util/Map;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    const-string v3, "initialDownloadConditions"

    .line 50
    .line 51
    invoke-direct {v2, v3, v0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 52
    .line 53
    .line 54
    sput-object v2, Ltp3;->c:Lcr0;

    .line 55
    .line 56
    new-instance v0, Lgh3;

    .line 57
    .line 58
    const/4 v2, 0x3

    .line 59
    invoke-direct {v0, v2}, Lgh3;-><init>(I)V

    .line 60
    .line 61
    .line 62
    invoke-static {v1, v0}, Les2;->o(Ljava/lang/Class;Lgh3;)Ljava/util/HashMap;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    new-instance v2, Lcr0;

    .line 67
    .line 68
    invoke-static {v0}, Les2;->p(Ljava/util/HashMap;)Ljava/util/Map;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    const-string v3, "updateDownloadConditions"

    .line 73
    .line 74
    invoke-direct {v2, v3, v0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 75
    .line 76
    .line 77
    sput-object v2, Ltp3;->d:Lcr0;

    .line 78
    .line 79
    new-instance v0, Lgh3;

    .line 80
    .line 81
    const/4 v2, 0x4

    .line 82
    invoke-direct {v0, v2}, Lgh3;-><init>(I)V

    .line 83
    .line 84
    .line 85
    invoke-static {v1, v0}, Les2;->o(Ljava/lang/Class;Lgh3;)Ljava/util/HashMap;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    new-instance v1, Lcr0;

    .line 90
    .line 91
    invoke-static {v0}, Les2;->p(Ljava/util/HashMap;)Ljava/util/Map;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    const-string v2, "isModelUpdateEnabled"

    .line 96
    .line 97
    invoke-direct {v1, v2, v0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 98
    .line 99
    .line 100
    sput-object v1, Ltp3;->e:Lcr0;

    .line 101
    .line 102
    return-void
.end method


# virtual methods
.method public final encode(Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 0

    .line 1
    check-cast p1, Lfx3;

    .line 2
    .line 3
    check-cast p2, Lex1;

    .line 4
    .line 5
    sget-object p0, Ltp3;->b:Lcr0;

    .line 6
    .line 7
    iget-object p1, p1, Lfx3;->a:Ldx3;

    .line 8
    .line 9
    invoke-interface {p2, p0, p1}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 10
    .line 11
    .line 12
    sget-object p0, Ltp3;->c:Lcr0;

    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    invoke-interface {p2, p0, p1}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 16
    .line 17
    .line 18
    sget-object p0, Ltp3;->d:Lcr0;

    .line 19
    .line 20
    invoke-interface {p2, p0, p1}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 21
    .line 22
    .line 23
    sget-object p0, Ltp3;->e:Lcr0;

    .line 24
    .line 25
    invoke-interface {p2, p0, p1}, Lex1;->add(Lcr0;Ljava/lang/Object;)Lex1;

    .line 26
    .line 27
    .line 28
    return-void
.end method
