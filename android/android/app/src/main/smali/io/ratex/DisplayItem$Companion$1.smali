.class final Lio/ratex/DisplayItem$Companion$1;
.super Ldk1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayItem;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ldk1;",
        "Lsy0;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lio/ratex/DisplayItem$Companion$1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lio/ratex/DisplayItem$Companion$1;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/DisplayItem$Companion$1;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/DisplayItem$Companion$1;->INSTANCE:Lio/ratex/DisplayItem$Companion$1;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Ldk1;-><init>(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .locals 0

    .line 75
    invoke-virtual {p0}, Lio/ratex/DisplayItem$Companion$1;->invoke()Lrj1;

    move-result-object p0

    return-object p0
.end method

.method public final invoke()Lrj1;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lrj1;"
        }
    .end annotation

    .line 1
    new-instance v0, Lbj2;

    .line 2
    .line 3
    const-class p0, Lio/ratex/DisplayItem;

    .line 4
    .line 5
    invoke-static {p0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    const-class p0, Lio/ratex/DisplayItem$GlyphPath;

    .line 10
    .line 11
    invoke-static {p0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    const-class v1, Lio/ratex/DisplayItem$Line;

    .line 16
    .line 17
    invoke-static {v1}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    const-class v3, Lio/ratex/DisplayItem$Path;

    .line 22
    .line 23
    invoke-static {v3}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    const-class v4, Lio/ratex/DisplayItem$Rect;

    .line 28
    .line 29
    invoke-static {v4}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 30
    .line 31
    .line 32
    move-result-object v4

    .line 33
    const/4 v5, 0x4

    .line 34
    move-object v6, v3

    .line 35
    new-array v3, v5, [Llj1;

    .line 36
    .line 37
    const/4 v7, 0x0

    .line 38
    aput-object p0, v3, v7

    .line 39
    .line 40
    const/4 p0, 0x1

    .line 41
    aput-object v1, v3, p0

    .line 42
    .line 43
    const/4 v1, 0x2

    .line 44
    aput-object v6, v3, v1

    .line 45
    .line 46
    const/4 v6, 0x3

    .line 47
    aput-object v4, v3, v6

    .line 48
    .line 49
    new-array v4, v5, [Lrj1;

    .line 50
    .line 51
    sget-object v5, Lio/ratex/DisplayItem$GlyphPath$$serializer;->INSTANCE:Lio/ratex/DisplayItem$GlyphPath$$serializer;

    .line 52
    .line 53
    aput-object v5, v4, v7

    .line 54
    .line 55
    sget-object v5, Lio/ratex/DisplayItem$Line$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Line$$serializer;

    .line 56
    .line 57
    aput-object v5, v4, p0

    .line 58
    .line 59
    sget-object p0, Lio/ratex/DisplayItem$Path$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Path$$serializer;

    .line 60
    .line 61
    aput-object p0, v4, v1

    .line 62
    .line 63
    sget-object p0, Lio/ratex/DisplayItem$Rect$$serializer;->INSTANCE:Lio/ratex/DisplayItem$Rect$$serializer;

    .line 64
    .line 65
    aput-object p0, v4, v6

    .line 66
    .line 67
    new-array v5, v7, [Ljava/lang/annotation/Annotation;

    .line 68
    .line 69
    const-string v1, "io.ratex.DisplayItem"

    .line 70
    .line 71
    invoke-direct/range {v0 .. v5}, Lbj2;-><init>(Ljava/lang/String;Lh10;[Llj1;[Lrj1;[Ljava/lang/annotation/Annotation;)V

    .line 72
    .line 73
    .line 74
    return-object v0
.end method
