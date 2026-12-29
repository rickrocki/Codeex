.class public final Ldp3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Ldp3;


# instance fields
.field public final a:Lnu0;

.field public final b:Ljava/util/concurrent/ConcurrentHashMap;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ldp3;

    .line 2
    .line 3
    invoke-direct {v0}, Ldp3;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Ldp3;->c:Ldp3;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Ldp3;->b:Ljava/util/concurrent/ConcurrentHashMap;

    .line 10
    .line 11
    new-instance v0, Lnu0;

    .line 12
    .line 13
    const/4 v1, 0x2

    .line 14
    invoke-direct {v0, v1}, Lnu0;-><init>(B)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Ldp3;->a:Lnu0;

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/Class;)Lvo3;
    .locals 5

    .line 1
    sget-object v0, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p1, :cond_5

    .line 5
    .line 6
    iget-object v1, p0, Ldp3;->b:Ljava/util/concurrent/ConcurrentHashMap;

    .line 7
    .line 8
    invoke-virtual {v1, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    check-cast v2, Lvo3;

    .line 13
    .line 14
    if-nez v2, :cond_4

    .line 15
    .line 16
    sget-object v2, Llp3;->a:Ljava/lang/Class;

    .line 17
    .line 18
    const-class v2, Lvm3;

    .line 19
    .line 20
    invoke-virtual {v2, p1}, Ljava/lang/Class;->isAssignableFrom(Ljava/lang/Class;)Z

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    if-nez v3, :cond_0

    .line 25
    .line 26
    sget-object v3, Llp3;->a:Ljava/lang/Class;

    .line 27
    .line 28
    if-eqz v3, :cond_0

    .line 29
    .line 30
    invoke-virtual {v3, p1}, Ljava/lang/Class;->isAssignableFrom(Ljava/lang/Class;)Z

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    if-nez v3, :cond_0

    .line 35
    .line 36
    const-string p0, "Message classes must extend GeneratedMessage or GeneratedMessageLite"

    .line 37
    .line 38
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    return-object v0

    .line 42
    :cond_0
    iget-object p0, p0, Ldp3;->a:Lnu0;

    .line 43
    .line 44
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast p0, Lco3;

    .line 47
    .line 48
    invoke-virtual {p0, p1}, Lco3;->zzb(Ljava/lang/Class;)Lhp3;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v2, p1}, Ljava/lang/Class;->isAssignableFrom(Ljava/lang/Class;)Z

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    if-eqz v2, :cond_1

    .line 60
    .line 61
    sget v0, Lap3;->a:I

    .line 62
    .line 63
    sget-object v0, Lyn3;->b:Lvn3;

    .line 64
    .line 65
    sget-object v2, Llp3;->c:Liq3;

    .line 66
    .line 67
    sget-object v3, Lmm3;->a:Lkm3;

    .line 68
    .line 69
    sget v3, Lko3;->a:I

    .line 70
    .line 71
    invoke-static {p0, v0, v2}, Lvo3;->l(Lhp3;Lyn3;Liq3;)Lvo3;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    goto :goto_0

    .line 76
    :cond_1
    sget v2, Lap3;->a:I

    .line 77
    .line 78
    sget-object v2, Lyn3;->a:Lsn3;

    .line 79
    .line 80
    sget-object v3, Llp3;->b:Liq3;

    .line 81
    .line 82
    sget-object v4, Lmm3;->a:Lkm3;

    .line 83
    .line 84
    if-eqz v4, :cond_3

    .line 85
    .line 86
    sget v0, Lko3;->a:I

    .line 87
    .line 88
    invoke-static {p0, v2, v3}, Lvo3;->l(Lhp3;Lyn3;Liq3;)Lvo3;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    :goto_0
    invoke-virtual {v1, p1, p0}, Ljava/util/concurrent/ConcurrentHashMap;->putIfAbsent(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    move-result-object p1

    .line 96
    check-cast p1, Lvo3;

    .line 97
    .line 98
    if-nez p1, :cond_2

    .line 99
    .line 100
    return-object p0

    .line 101
    :cond_2
    return-object p1

    .line 102
    :cond_3
    const-string p0, "Protobuf runtime is not correctly loaded."

    .line 103
    .line 104
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    return-object v0

    .line 108
    :cond_4
    return-object v2

    .line 109
    :cond_5
    const-string p0, "messageType"

    .line 110
    .line 111
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    return-object v0
.end method
