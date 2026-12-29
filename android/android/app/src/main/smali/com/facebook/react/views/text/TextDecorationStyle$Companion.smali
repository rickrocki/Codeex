.class public final Lcom/facebook/react/views/text/TextDecorationStyle$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/TextDecorationStyle;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/text/TextDecorationStyle$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final fromString(Ljava/lang/String;)Lcom/facebook/react/views/text/TextDecorationStyle;
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    sparse-switch p0, :sswitch_data_0

    .line 8
    .line 9
    .line 10
    goto :goto_0

    .line 11
    :sswitch_0
    const-string p0, "wavy"

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    sget-object p0, Lcom/facebook/react/views/text/TextDecorationStyle;->WAVY:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 20
    .line 21
    return-object p0

    .line 22
    :sswitch_1
    const-string p0, "double"

    .line 23
    .line 24
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-eqz p0, :cond_0

    .line 29
    .line 30
    sget-object p0, Lcom/facebook/react/views/text/TextDecorationStyle;->DOUBLE:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 31
    .line 32
    return-object p0

    .line 33
    :sswitch_2
    const-string p0, "dotted"

    .line 34
    .line 35
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-eqz p0, :cond_0

    .line 40
    .line 41
    sget-object p0, Lcom/facebook/react/views/text/TextDecorationStyle;->DOTTED:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 42
    .line 43
    return-object p0

    .line 44
    :sswitch_3
    const-string p0, "dashed"

    .line 45
    .line 46
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    if-eqz p0, :cond_0

    .line 51
    .line 52
    sget-object p0, Lcom/facebook/react/views/text/TextDecorationStyle;->DASHED:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 53
    .line 54
    return-object p0

    .line 55
    :cond_0
    :goto_0
    sget-object p0, Lcom/facebook/react/views/text/TextDecorationStyle;->SOLID:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 56
    .line 57
    return-object p0

    .line 58
    nop

    .line 59
    :sswitch_data_0
    .sparse-switch
        -0x4fcea04f -> :sswitch_3
        -0x4f08b5d6 -> :sswitch_2
        -0x4f08842f -> :sswitch_1
        0x37930d -> :sswitch_0
    .end sparse-switch
.end method
